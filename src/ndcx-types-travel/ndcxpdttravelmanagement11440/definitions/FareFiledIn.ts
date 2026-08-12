import { FiledFare } from "./FiledFare";

/**
 * FareFiledIn
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareFiledIn {
    /** xsd:decimal */
    BaseAmount?: number;
    /** xsd:decimal */
    NUC_Amount?: number;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    ExchangeRate?: string;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    TicketBulkMask?: string;
    /** FiledFare */
    FiledFare?: FiledFare;
}
