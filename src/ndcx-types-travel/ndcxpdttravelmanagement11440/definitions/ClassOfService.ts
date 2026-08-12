
/**
 * ClassOfService
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ClassOfService {
    /** Flight_COS_SimpleType|xsd:string|pattern */
    Code?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    MarketingName?: string;
    /** xsd:string */
    FareBasisCode?: string;
}
