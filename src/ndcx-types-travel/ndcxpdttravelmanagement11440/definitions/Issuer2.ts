
/**
 * Issuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Issuer2 {
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    AgencyID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
}
