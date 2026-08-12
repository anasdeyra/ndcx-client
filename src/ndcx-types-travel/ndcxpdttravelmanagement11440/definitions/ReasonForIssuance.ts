
/**
 * ReasonForIssuance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface ReasonForIssuance {
    /** IATA_CodeType|xs:string|pattern */
    RFIC?: string;
    /** xs:string|pattern */
    Code?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Description?: string;
}
