export interface NdcxConfig {
  username: string;
  password: string;
  officeId: string;
  endpoint: string;
  /** Local path to the NDCX Technical WSDL. */
  wsdlPath: string;
  /** Request timeout in milliseconds. Default: 30 000. */
  timeout?: number;
  /** AgentDutyCode sent in AMA_SecurityHostedUser header. Default: "SU" */
  agentDutyCode?: string;
  /** RequestorType sent in AMA_SecurityHostedUser header. Default: "U" */
  requestorType?: string;
  /** POS_Type sent in AMA_SecurityHostedUser header. Default: "1" */
  posType?: string;
}

export interface SessionState {
  sessionId: string;
  securityToken: string;
  sequenceNumber: number;
}

export interface NdcxErrorOptions {
  faultCode?: string;
  faultString?: string;
  rawResponse?: string;
  rawRequest?: string;
}

/**
 * Error thrown for any SOAP fault or transport failure. `rawRequest` and
 * `rawResponse` carry the full envelopes (useful for debugging) — they include
 * the WS-Security header (nonce, password digest) and any active session
 * tokens. They are defined as non-enumerable, so they will NOT appear in
 * `JSON.stringify(err)`, `util.inspect(err)`, or default error reporters
 * (Sentry, console.error, etc.). Read them explicitly via `err.rawRequest`
 * when you need them.
 */
export class NdcxError extends Error {
  readonly faultCode?: string;
  readonly faultString?: string;
  readonly rawResponse?: string;
  readonly rawRequest?: string;

  constructor(message: string, options?: NdcxErrorOptions) {
    super(message);
    this.name = "NdcxError";
    this.faultCode = options?.faultCode;
    this.faultString = options?.faultString;

    Object.defineProperty(this, "rawRequest", {
      value: options?.rawRequest,
      enumerable: false,
      writable: false,
      configurable: false,
    });
    Object.defineProperty(this, "rawResponse", {
      value: options?.rawResponse,
      enumerable: false,
      writable: false,
      configurable: false,
    });
  }

  toJSON(): {
    name: string;
    message: string;
    faultCode?: string;
    faultString?: string;
  } {
    return {
      name: this.name,
      message: this.message,
      faultCode: this.faultCode,
      faultString: this.faultString,
    };
  }

  static fromSoapFault(
    err: unknown,
    rawResponse?: string,
    rawRequest?: string,
  ): NdcxError {
    if (err instanceof NdcxError) return err;
    const e = err as any;
    const fault =
      e?.root?.Envelope?.Body?.Fault ?? e?.cause?.root?.Envelope?.Body?.Fault;
    if (fault) {
      const faultString: string | undefined =
        fault.faultstring ?? fault.faultString;
      const faultCode: string | undefined = fault.faultcode ?? fault.faultCode;
      return new NdcxError(faultString ?? "NDCX SOAP fault", {
        faultCode,
        faultString,
        rawResponse,
        rawRequest,
      });
    }
    const message = e instanceof Error ? e.message : String(e);
    return new NdcxError(message, { rawResponse, rawRequest });
  }
}