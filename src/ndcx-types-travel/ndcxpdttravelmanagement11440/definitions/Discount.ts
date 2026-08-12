import { DiscountContext } from "./DiscountContext";

/**
 * Discount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Discount {
    /** xs:decimal */
    DiscountAmount?: number;
    /** PercentType|xs:decimal */
    DiscountPercent?: number;
    /** xs:decimal */
    PreDiscountedAmount?: number;
    /** TextType|xs:string */
    AppText?: string;
    /** TextType|xs:string */
    DescText?: string;
    /** DiscountContext[] */
    DiscountContext?: Array<DiscountContext>;
}
