
/**
 * OfferAssocations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface OfferAssocations {
    /** ID_Type|xs:token */
    OfferRefID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerRefCode?: string;
    /** ID_Type|xs:token */
    ResponseRefID?: string;
    /** ID_Type|xs:token */
    OfferItemRefID?: Array<string>;
}
