
/**
 * RFISC_DefinedType
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface RfiscDefinedType {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Definition?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    TableName?: string;
    /** xs:anyURI */
    Link?: string;
}
