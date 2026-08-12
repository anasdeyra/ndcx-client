import { Carrier1 } from "./Carrier1";
import { Identification } from "./Identification";
import { CouponList } from "./CouponList";

/**
 * icw
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Icw {
    /** carrier */
    carrier?: Carrier1;
    /** identification */
    identification?: Identification;
    /** couponList[] */
    couponList?: Array<CouponList>;
}
