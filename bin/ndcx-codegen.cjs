#!/usr/bin/env node

/**
 * Codegen script for NDCX SOAP Client.
 *
 * Runs wsdl-tsclient to generate base types and then generates a
 * TypedNdcxClient wrapper with concrete-typed methods for each operation.
 *
 * Usage:
 *   ndcx-codegen --wsdl <path> --out <dir> --operations <path> --client-import <module>
 *
 * The --operations file is a CommonJS module that exports an array of
 * [wrapperName, inputTypeName, replyTypeName] tuples.
 */

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const args = {
    wsdl: "",
    out: "./src/ndcx-types",
    clientImport: "",
    operations: "",
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--wsdl")               args.wsdl = argv[++i];
    else if (a === "--out")           args.out = argv[++i];
    else if (a === "--client-import") args.clientImport = argv[++i];
    else if (a === "--operations")    args.operations = argv[++i];
    else if (a === "-h" || a === "--help") {
      process.stdout.write(USAGE);
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${a}`);
      process.stderr.write(USAGE);
      process.exit(1);
    }
  }
  return args;
}

const USAGE = `Usage:
  ndcx-codegen --wsdl <path> --operations <path> [--out <dir>] [--client-import <module>]

  --wsdl           Path to the NDCX WSDL (required)
  --operations     Path to a CommonJS module exporting [name, inputType, replyType]
                   tuples (required)
  --out            Output directory (default: ./src/ndcx-types)
  --client-import  Module specifier the generated wrapper uses to import
                   NdcxClient / NdcxConfig / SessionState / NdcxError.
                   Default: "ndcx-client" when installed from npm,
                   "../index.js" when run from the source repo.
`;

function defaultClientImport() {
  const inNodeModules = __dirname.split(path.sep).includes("node_modules");
  return inNodeModules ? "ndcx-client" : "../index.js";
}

function findServiceDir(outDir) {
  if (!fs.existsSync(outDir)) return null;
  const candidates = fs.readdirSync(outDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .map((name) => {
      const indexPath = path.join(outDir, name, "index.ts");
      if (!fs.existsSync(indexPath)) return null;
      return { name, mtimeMs: fs.statSync(indexPath).mtimeMs };
    })
    .filter(Boolean)
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  if (candidates.length === 0) return null;
  return candidates[0].name;
}

function postProcessWindows(outDir, serviceDir) {
  const indexFile = path.join(outDir, serviceDir, "index.ts");
  if (!fs.existsSync(indexFile)) return;

  // 1. Fix casing collisions caused by Windows overwriting files
  //    (different XSD elements that differ only in case resolve to the
  //    same physical filename on a case-insensitive filesystem).
  const replacements = [
    { bad: "CodeshareDetails1", good: "CodeShareDetails1" },
    { bad: "CodeshareDetails", good: "CodeShareDetails" },
    { bad: "CodeShareDetails1", good: "CodeShareDetails1" },
    { bad: "CodeShareDetails", good: "CodeShareDetails" },
    { bad: "CityPair", good: "Citypair" },
    { bad: "FareRouteGrp", good: "FarerouteGrp" },
    { bad: "OffPointDetails1", good: "OffpointDetails1" },
    { bad: "OffPointDetails", good: "OffpointDetails" },
  ];

  function replaceInFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    let content = fs.readFileSync(filePath, "utf8");
    let changed = false;
    for (const { bad, good } of replacements) {
      const regex = new RegExp(`\\b${bad}\\b`, "g");
      if (regex.test(content)) {
        content = content.replace(regex, good);
        changed = true;
      }
    }
    if (changed) fs.writeFileSync(filePath, content, "utf8");
  }

  // Rename files on disk (Windows is case-insensitive, so different-cased
  // filenames collide; we need to normalise the actual filename to match
  // the post-processed imports).
  const defDir = path.join(outDir, serviceDir, "definitions");
  if (fs.existsSync(defDir)) {
    // First pass: rewrite content
    for (const file of fs.readdirSync(defDir)) {
      replaceInFile(path.join(defDir, file));
    }
    // Second pass: rename files via a temp intermediate so case-only changes
    // work on Windows (which can't rename A.ts -> a.ts directly).
    const entries = fs.readdirSync(defDir);
    for (const file of entries) {
      let target = file;
      for (const { bad, good } of replacements) {
        const stem = file.replace(/\.ts$/, "");
        if (stem === bad) {
          target = `${good}.ts`;
          break;
        }
      }
      if (target !== file) {
        const src = path.join(defDir, file);
        const tmp = path.join(defDir, `__rename_${Date.now()}_${Math.random().toString(36).slice(2)}.ts`);
        const dst = path.join(defDir, target);
        fs.copyFileSync(src, tmp);
        fs.unlinkSync(src);
        fs.copyFileSync(tmp, dst);
        fs.unlinkSync(tmp);
      }
    }
  }
  replaceInFile(indexFile);

  // 2. Remove duplicate exports in index.ts
  let indexContent = fs.readFileSync(indexFile, "utf8");
  const seenExports = new Set();
  const lines = indexContent.split("\n");
  const newLines = lines.filter((line) => {
    const match = line.match(/^export\s+{\s*([^}]+)\s*}\s+from/);
    if (match) {
      const name = match[1].trim();
      if (seenExports.has(name)) return false;
      seenExports.add(name);
    } else if (line.includes("export * from")) {
      const matchStar = line.match(/^export\s+\*\s+from\s+["']\.\/definitions\/([^"']+)["'];/);
      if (matchStar) {
        const name = matchStar[1].trim();
        if (seenExports.has(name)) return false;
        seenExports.add(name);
      }
    }
    return true;
  });
  fs.writeFileSync(indexFile, newLines.join("\n"), "utf8");
}

function generateTypedClient(serviceDir, clientImport, operations) {
  const methods = operations.map(([wrapper, input, reply]) => `
  ${wrapper}(params: types.${input}): Promise<types.${reply}> {
    return this.client.${wrapper}<types.${reply}, types.${input}>(params);
  }`).join("\n");

  return `// Generated by ndcx-codegen — do not edit.
// Regenerate with: npx ndcx-codegen --wsdl <path> --operations <path> --out <dir>

import {
  NdcxClient,
  type NdcxConfig,
  type SessionState,
} from "${clientImport}";
import type * as types from "./${serviceDir}";

/** Typed wrapper around NdcxClient — methods carry concrete types
 *  derived from your WSDL, so callers don't need to specify generics. */
export class TypedNdcxClient {
  private constructor(private readonly client: NdcxClient) {}

  static async create(config: NdcxConfig): Promise<TypedNdcxClient> {
    return new TypedNdcxClient(await NdcxClient.create(config));
  }

  /** Underlying generic client — use for operations not covered here. */
  get raw(): NdcxClient { return this.client; }

  get lastRequest():  string | undefined { return this.client.lastRequest;  }
  get lastResponse(): string | undefined { return this.client.lastResponse; }

  beginSession(): void {
    this.client.beginSession();
  }

  endSession(): void {
    this.client.endSession();
  }

  get session(): SessionState | undefined {
    return this.client.session;
  }

  get sessionStatus(): string {
    return this.client.sessionStatus;
  }
${methods}
}
`;
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.wsdl) {
    process.stderr.write("Error: --wsdl <path> is required.\n\n");
    process.stderr.write(USAGE);
    process.exit(1);
  }
  if (!args.operations) {
    process.stderr.write("Error: --operations <path> is required.\n\n");
    process.stderr.write(USAGE);
    process.exit(1);
  }
  if (!fs.existsSync(args.wsdl)) {
    console.error(`Error: WSDL not found at ${args.wsdl}`);
    process.exit(1);
  }
  if (!fs.existsSync(args.operations)) {
    console.error(`Error: operations file not found at ${args.operations}`);
    process.exit(1);
  }

  if (!args.clientImport) {
    args.clientImport = defaultClientImport();
  }

  fs.mkdirSync(args.out, { recursive: true });

  console.log(`Generating SOAP bindings from ${args.wsdl} -> ${args.out}`);
  const wsdlTool = path.join(
    path.dirname(process.argv[1]),
    "..",
    "node_modules",
    ".bin",
    process.platform === "win32" ? "wsdl-tsclient.cmd" : "wsdl-tsclient",
  );

  const result = spawnSync(wsdlTool, [
    args.wsdl,
    "-o", args.out,
    "--emitDefinitionsOnly",
  ], { stdio: "inherit", shell: true });
  if (result.status !== 0) {
    console.error("wsdl-tsclient failed.");
    process.exit(result.status || 1);
  }

  const serviceDir = findServiceDir(args.out);
  if (!serviceDir) {
    console.error(`Error: no service directory with index.ts found under ${args.out}.`);
    process.exit(1);
  }

  postProcessWindows(args.out, serviceDir);

  const operations = require(path.resolve(args.operations));
  if (!Array.isArray(operations) || operations.length === 0) {
    console.error(`Error: operations file did not export a non-empty array.`);
    process.exit(1);
  }

  const typedClientPath = path.join(args.out, "typed-client.ts");
  fs.writeFileSync(
    typedClientPath,
    generateTypedClient(serviceDir, args.clientImport, operations),
    "utf8",
  );
  console.log(`Generated typed wrapper -> ${typedClientPath}`);
  console.log(`Service namespace:         ${serviceDir}`);
  console.log(`Operations:                ${operations.length}`);
  console.log("\nUse it:");
  console.log(`  import { TypedNdcxClient } from "${path.relative(process.cwd(), args.out).replace(/\\/g, "/") || "."}/typed-client";`);
}

if (require.main === module) {
  main();
}

module.exports = { generateTypedClient };