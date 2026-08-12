import { FiledFare3 } from "./FiledFare3";

/**
 * FareFiledIn
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FareFiledIn3 {
    /** xs:decimal */
    BaseAmount?: number;
    /** xs:decimal */
    NUC_Amount?: number;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    ExchangeRate?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    TicketBulkMask?: string;
    /** FiledFare */
    FiledFare?: FiledFare3;
}
