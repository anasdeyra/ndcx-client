
/**
 * Issuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Issuer {
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    AgencyID?: string;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    PartnerID?: string;
}
