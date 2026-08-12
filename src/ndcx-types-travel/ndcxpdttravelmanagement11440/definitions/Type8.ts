import { Position2 } from "./Position2";

/**
 * Type
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Type8 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Definition?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    TableName?: string;
    /** xs:anyURI */
    Link?: string;
    /** Position */
    Position?: Position2;
}
