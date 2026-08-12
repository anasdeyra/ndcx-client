
/**
 * OfferAssociation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface OfferAssociation2 {
    /** ID_Type|xs:token */
    OfferRefID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** ID_Type|xs:token */
    ResponseRefID?: string;
    /** ID_Type|xs:token */
    OfferItemRefID?: Array<string>;
}
