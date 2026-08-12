
/**
 * SaleDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface SaleDetail {
    /** xs:decimal */
    Markup?: number;
    /** xs:decimal */
    Margin?: number;
    /** xs:decimal */
    ServiceFee?: number;
    /** xs:token */
    PassengerRefs?: Array<string>;
}
