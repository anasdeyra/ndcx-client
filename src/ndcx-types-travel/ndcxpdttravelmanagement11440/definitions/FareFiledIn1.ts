import { FiledFare1 } from "./FiledFare1";

/**
 * FareFiledIn
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FareFiledIn1 {
    /** xs:decimal */
    BaseAmount?: number;
    /** xs:decimal */
    NUC_Amount?: number;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    ExchangeRate?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TicketBulkMask?: string;
    /** FiledFare */
    FiledFare?: FiledFare1;
}
