import { DiscountDetails2 } from "./DiscountDetails2";

/**
 * ptcDiscountCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PtcDiscountCode {
    /** discountDetails */
    discountDetails?: DiscountDetails2;
    /** otherDiscountDetails[] */
    otherDiscountDetails?: Array<DiscountDetails2>;
}
