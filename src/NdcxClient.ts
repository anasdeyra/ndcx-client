import { randomBytes, randomUUID } from "crypto";
import {
  createClientAsync as soapCreateClientAsync,
  Client as SoapClient,
} from "soap";
import { resolve } from "path";
import { computePasswordDigest, escapeXml } from "./security.js";
import { NdcxConfig, NdcxError, SessionState } from "./types.js";

const BASE = "http://webservices.amadeus.com";
const DEFAULT_TIMEOUT_MS = 30_000;
const WSA_NS = "http://www.w3.org/2005/08/addressing";
const WSSE_NS =
  "http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd";
const WSU_NS =
  "http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd";
const AWSSE_NS = "http://xml.amadeus.com/2010/06/Session_v3";
const AMASEC_NS = "http://xml.amadeus.com/2010/06/Security_v1";

type SessionStatus = "none" | "start" | "series" | "end";

const OPERATIONS = {
  // ── NDCX_TST_1.0_Technical.wsdl (10 ops) ────────────────────────────────
  fareMasterPricerTravelBoardSearch: {
    action: `${BASE}/FMPTBQ_24_6_1A`,
    method: "Fare_MasterPricerTravelBoardSearchAsync",
  },
  pnrAddMultiElements: {
    action: `${BASE}/PNRADD_22_1_1A`,
    method: "PNR_AddMultiElementsAsync",
  },
  pnrCancel: {
    action: `${BASE}/PNRXCL_22_1_1A`,
    method: "PNR_CancelAsync",
  },
  pnrRetrieve: {
    action: `${BASE}/PNRRET_21_1_1A`,
    method: "PNR_RetrieveAsync",
  },
  pnrList: {
    action: `${BASE}/PNRRET_21_1_1A`,
    method: "PNR_Retrieve2Async",
  },
  queueList: {
    action: `${BASE}/QDQLRQ_11_1_1A`,
    method: "Queue_ListAsync",
  },
  queuePlacePnr: {
    action: `${BASE}/QUQPCQ_03_1_1A`,
    method: "Queue_PlacePNRAsync",
  },
  securitySignOut: {
    action: `${BASE}/VLSSOQ_04_1_1A`,
    method: "Security_SignOutAsync",
  },
  ticketDisplayTsmp: {
    action: `${BASE}/TTSMRQ_13_1_1A`,
    method: "Ticket_DisplayTSMPAsync",
  },
  ticketDisplayTst: {
    action: `${BASE}/TTSTRQ_15_1_1A`,
    method: "Ticket_DisplayTSTAsync",
  },
  // ── NDCX_PDT_Travel_Management_1.14_4.0.wsdl (9 ops) ────────────────────
  travelOfferPrice: {
    action: `${BASE}/Travel_OfferPrice_1.3`,
    method: "Travel_OfferPriceAsync",
  },
  travelOrderCancel: {
    action: `${BASE}/Travel_OrderCancel_1.0`,
    method: "Travel_OrderCancelAsync",
  },
  travelOrderChange: {
    action: `${BASE}/Travel_OrderChange_1.9`,
    method: "Travel_OrderChangeAsync",
  },
  travelOrderCreate: {
    action: `${BASE}/Travel_OrderCreate_1.7`,
    method: "Travel_OrderCreateAsync",
  },
  travelOrderPay: {
    action: `${BASE}/Travel_OrderPay_1.7`,
    method: "Travel_OrderPayAsync",
  },
  travelOrderReshop: {
    action: `${BASE}/Travel_OrderReshop_1.6`,
    method: "Travel_OrderReshopAsync",
  },
  travelOrderRetrieve: {
    action: `${BASE}/Travel_OrderRetrieve_1.7`,
    method: "Travel_OrderRetrieveAsync",
  },
  travelSeatAvailability: {
    action: `${BASE}/Travel_SeatAvailability_1.0`,
    method: "Travel_SeatAvailabilityAsync",
  },
  travelServiceList: {
    action: `${BASE}/Travel_ServiceList_1.1`,
    method: "Travel_ServiceListAsync",
  },
} as const;

const REQUIRED_FIELDS = [
  "username",
  "password",
  "officeId",
  "endpoint",
  "wsdlPath",
] as const;

export class NdcxClient {
  private serialQueue: Promise<unknown> = Promise.resolve();
  private _session?: SessionState;
  private _sessionStatus: SessionStatus = "none";

  private constructor(
    private readonly client: SoapClient,
    private readonly config: NdcxConfig,
  ) {
    const wsdl = (this.client as any).wsdl;
    const wsaDecl = `xmlns:wsa="${WSA_NS}"`;
    if (
      typeof wsdl?.xmlnsInEnvelope === "string" &&
      !wsdl.xmlnsInEnvelope.includes(wsaDecl)
    ) {
      wsdl.xmlnsInEnvelope += ` ${wsaDecl}`;
    }
  }

  get session(): SessionState | undefined {
    return this._session;
  }
  get sessionStatus(): SessionStatus {
    return this._sessionStatus;
  }

  private static readonly wsdlCache = new Map<string, any>();

  static async create(config: NdcxConfig): Promise<NdcxClient> {
    const trimmedConfig: NdcxConfig = {
      ...config,
      username: config.username?.trim(),
      password: config.password?.trim(),
      officeId: config.officeId?.trim(),
      endpoint: config.endpoint?.trim(),
      wsdlPath: config.wsdlPath?.trim(),
    };

    const missing = REQUIRED_FIELDS.filter((k) => !trimmedConfig[k]);
    if (missing.length) {
      throw new NdcxError(
        `NdcxConfig is missing required fields: ${missing.join(", ")}`,
      );
    }

    const options = {
      forceItemsEnumerable: true,
      attributesKey: "$attributes",
      ignoredNamespaces: {
        namespaces: ["targetNamespace", "typedNamespace"],
        override: true,
      },
      endpoint: trimmedConfig.endpoint,
      attributes: {
        "xmlns:wsa": WSA_NS,
        "xmlns:awsse": AWSSE_NS,
        "xmlns:amasec": AMASEC_NS,
      },
    };

    const cacheKey = `${resolve(trimmedConfig.wsdlPath)}|${trimmedConfig.endpoint}`;
    let client: SoapClient;

    const cached = NdcxClient.wsdlCache.get(cacheKey);
    if (cached) {
      client = new SoapClient(cached, trimmedConfig.endpoint, options);
    } else {
      client = await soapCreateClientAsync(trimmedConfig.wsdlPath, options);
      NdcxClient.wsdlCache.set(cacheKey, (client as any).wsdl);
    }

    return new NdcxClient(client, trimmedConfig);
  }

  beginSession(): void {
    this._sessionStatus = "start";
  }
  endSession(): void {
    if (this._sessionStatus !== "none") this._sessionStatus = "end";
  }

  // ── NDCX_TST_1.0 methods ────────────────────────────────────────────────
  masterPricerSearch<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.fareMasterPricerTravelBoardSearch, params);
  }
  pnrAddMultiElements<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.pnrAddMultiElements, params);
  }
  pnrCancel<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.pnrCancel, params);
  }
  pnrRetrieve<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.pnrRetrieve, params);
  }
  pnrList<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.pnrList, params);
  }
  queueList<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.queueList, params);
  }
  queuePlacePnr<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.queuePlacePnr, params);
  }
  signOut<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.securitySignOut, params);
  }
  ticketDisplayTsmp<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.ticketDisplayTsmp, params);
  }
  ticketDisplayTst<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.ticketDisplayTst, params);
  }

  // ── Travel_Management methods ────────────────────────────────────────────
  travelOfferPrice<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOfferPrice, params);
  }
  travelOrderCancel<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderCancel, params);
  }
  travelOrderChange<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderChange, params);
  }
  travelOrderCreate<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderCreate, params);
  }
  travelOrderPay<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderPay, params);
  }
  travelOrderReshop<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderReshop, params);
  }
  travelOrderRetrieve<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelOrderRetrieve, params);
  }
  travelSeatAvailability<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelSeatAvailability, params);
  }
  travelServiceList<R = unknown, P = unknown>(params: P): Promise<R> {
    return this.invoke<R, P>(OPERATIONS.travelServiceList, params);
  }

  get lastRequest(): string | undefined {
    return this.client.lastRequest;
  }
  get lastResponse(): string | undefined {
    return this.client.lastResponse;
  }

  invokeRaw<R = unknown, P = unknown>(
    action: string,
    methodName: string,
    params: P,
  ): Promise<R> {
    return this.invoke<R, P>({ action, method: methodName }, params);
  }

  private invoke<R, P>(
    op: { action: string; method: string },
    params: P,
  ): Promise<R> {
    return this.call<R>(op.action, op.method, params);
  }

  private async call<R>(
    action: string,
    method: string,
    params: unknown,
  ): Promise<R> {
    const previous = this.serialQueue;
    let release!: () => void;
    this.serialQueue = new Promise<void>((r) => {
      release = r;
    });
    await previous.catch(() => {});

    const fn = (this.client as any)[method];
    if (typeof fn !== "function") {
      release();
      throw new NdcxError(
        `SOAP method "${method}" not found on client — check WSDL bindings`,
      );
    }

    try {
      this.setupHeaders(action);
      const timeoutMs = this.config.timeout ?? DEFAULT_TIMEOUT_MS;

      const invocation = new Promise<{ result: R; soapHeader: any }>(
        (resolve, reject) => {
          fn.call(
            this.client,
            params,
            (err: unknown, res: R, _raw: string, header: any) => {
              if (err) reject(err);
              else resolve({ result: res, soapHeader: header });
            },
          );
        },
      );

      const { result, soapHeader } = await this.withTimeout(
        invocation,
        timeoutMs,
        method,
      );

      this.updateSessionFromResponse(soapHeader);
      return result;
    } catch (err) {
      if (err instanceof NdcxError) throw err;
      throw NdcxError.fromSoapFault(
        err,
        this.client.lastResponse,
        this.client.lastRequest,
      );
    } finally {
      release();
    }
  }

  private updateSessionFromResponse(soapHeader: any): void {
    if (this._sessionStatus === "none") return;

    const session = soapHeader?.Session ?? soapHeader?.["awsse:Session"];
    const wasEnd = this._sessionStatus === "end";

    if (!session) {
      if (wasEnd) {
        this._session = undefined;
        this._sessionStatus = "none";
      }
      return;
    }

    const sessionId = extractText(
      session.SessionId ?? session["awsse:SessionId"],
    );
    const securityToken = extractText(
      session.SecurityToken ?? session["awsse:SecurityToken"],
    );
    const sequenceRaw = extractText(
      session.SequenceNumber ?? session["awsse:SequenceNumber"],
    );

    if (
      sessionId === undefined ||
      securityToken === undefined ||
      sequenceRaw === undefined
    ) {
      throw new NdcxError(
        "Malformed awsse:Session header — missing SessionId, SecurityToken, or SequenceNumber",
      );
    }

    const sequenceNumber = Number.parseInt(sequenceRaw, 10);
    if (!Number.isFinite(sequenceNumber)) {
      throw new NdcxError(
        `Invalid awsse:SequenceNumber in response: ${sequenceRaw}`,
      );
    }

    this._session = {
      sessionId: sessionId.trim(),
      securityToken: securityToken.trim(),
      sequenceNumber,
    };

    if (this._sessionStatus === "start") {
      this._sessionStatus = "series";
    } else if (wasEnd) {
      this._session = undefined;
      this._sessionStatus = "none";
    }
  }

  private withTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number,
    methodName: string,
  ): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const id = setTimeout(() => {
        reject(
          new NdcxError(
            `SOAP call timeout after ${timeoutMs}ms for ${methodName}`,
          ),
        );
      }, timeoutMs);
      promise.then(resolve, reject).finally(() => clearTimeout(id));
    });
  }

  private setupHeaders(action: string): void {
    const nonce = randomBytes(16);
    const timestamp = new Date().toISOString();
    const encodedNonce = nonce.toString("base64");
    const passwordDigest = computePasswordDigest(
      this.config.password,
      nonce,
      timestamp,
    );

    const endpoint = escapeXml(this.config.endpoint.trim());
    const username = escapeXml(this.config.username.trim());
    const officeId = escapeXml(this.config.officeId.trim());
    const agentDutyCode = escapeXml(this.config.agentDutyCode ?? "SU");
    const requestorType = escapeXml(this.config.requestorType ?? "U");
    const posType = escapeXml(this.config.posType ?? "1");
    const escapedAction = escapeXml(action.trim());

    this.client.clearSoapHeaders();

    const statusCode =
      this._sessionStatus === "series"
        ? "InSeries"
        : this._sessionStatus === "end"
          ? "End"
          : "Start";

    const msgId = `urn:uuid:${randomUUID()}`;

    let header = `<wsa:MessageID xmlns:wsa="${WSA_NS}">${msgId}</wsa:MessageID>`;
    header += `<wsa:Action>${escapedAction}</wsa:Action>`;
    header += `<wsa:To>${endpoint}</wsa:To>`;

    if (this._session && this._session.sessionId) {
      const sid = escapeXml(this._session.sessionId);
      const tok = escapeXml(this._session.securityToken);
      const seq = escapeXml(String(this._session.sequenceNumber));
      header += `<awsse:Session xmlns:awsse="${AWSSE_NS}" TransactionStatusCode="${statusCode}">`;
      header += `<awsse:SessionId>${sid}</awsse:SessionId>`;
      header += `<awsse:SequenceNumber>${seq}</awsse:SequenceNumber>`;
      header += `<awsse:SecurityToken>${tok}</awsse:SecurityToken>`;
      header += `</awsse:Session>`;
    } else {
      header += `<awsse:Session xmlns:awsse="${AWSSE_NS}" TransactionStatusCode="${statusCode}"/>`;

      header += `<AMA_SecurityHostedUser xmlns="${AMASEC_NS}">`;
      header += `<UserID AgentDutyCode="${agentDutyCode}" RequestorType="${requestorType}" PseudoCityCode="${officeId}" POS_Type="${posType}"/>`;
      header += `</AMA_SecurityHostedUser>`;

      header += `<wsse:Security xmlns:wsse="${WSSE_NS}">`;
      header += `<wsse:UsernameToken xmlns:wsu="${WSU_NS}" wsu:Id="UsernameToken-1">`;
      header += `<wsse:Username>${username}</wsse:Username>`;
      header += `<wsse:Nonce EncodingType="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-soap-message-security-1.0#Base64Binary">${encodedNonce}</wsse:Nonce>`;
      header += `<wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordDigest">${passwordDigest}</wsse:Password>`;
      header += `<wsu:Created>${timestamp}</wsu:Created>`;
      header += `</wsse:UsernameToken>`;
      header += `</wsse:Security>`;
    }

    this.client.addSoapHeader(header);
  }
}

function extractText(value: unknown): string | undefined {
  if (value == null) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (typeof value === "object") {
    const v = value as Record<string, unknown>;
    if (typeof v._text === "string") return v._text;
    if (typeof v.$value === "string") return v.$value;
    if (typeof v._text === "number" || typeof v._text === "boolean") {
      return String(v._text);
    }
    if (typeof v.$value === "number" || typeof v.$value === "boolean") {
      return String(v.$value);
    }
  }
  return undefined;
}