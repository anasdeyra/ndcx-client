import { Remarks } from "./Remarks";

/**
 * Characteristic
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Characteristic {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Definition?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    TableName?: string;
    /** xsd:anyURI */
    Link?: string;
    /** Remarks */
    Remarks?: Remarks;
}
