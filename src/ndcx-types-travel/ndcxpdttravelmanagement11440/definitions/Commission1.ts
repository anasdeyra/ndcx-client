import { Remarks1 } from "./Remarks1";

/**
 * Commission
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Commission1 {
    /** a */
    0?: string;
    /** n */
    1?: string;
    /** n */
    2?: string;
    /** o */
    3?: string;
    /** t */
    4?: string;
    /** a */
    5?: string;
    /** t */
    6?: string;
    /** i */
    7?: string;
    /** o */
    8?: string;
    /** n */
    9?: string;
    /** xs:decimal */
    Amount?: number;
    /** WholePercentageSimpleType|xs:decimal|minInclusive,maxInclusive */
    Percentage?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** Remarks */
    Remarks?: Remarks1;
}
