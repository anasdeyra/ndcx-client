import { Address4 } from "./Address4";

/**
 * CashMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CashMethod {
    /** xs:decimal */
    Amount?: number;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TerminalID?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    ReceiptID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    AgentUserID?: string;
    /** Address */
    Address?: Address4;
}
