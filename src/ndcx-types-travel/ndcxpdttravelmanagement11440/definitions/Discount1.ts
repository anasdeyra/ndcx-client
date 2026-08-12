import { DiscountContext1 } from "./DiscountContext1";

/**
 * Discount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Discount1 {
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
    DiscountContext?: Array<DiscountContext1>;
}
