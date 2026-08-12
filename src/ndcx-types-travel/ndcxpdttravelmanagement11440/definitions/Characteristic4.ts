import { Remarks6 } from "./Remarks6";

/**
 * Characteristic
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Characteristic4 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Definition?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    TableName?: string;
    /** xs:anyURI */
    Link?: string;
    /** Remarks */
    Remarks?: Remarks6;
}
