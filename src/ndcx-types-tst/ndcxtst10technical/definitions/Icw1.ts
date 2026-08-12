import { Carrier2 } from "./Carrier2";
import { Identification1 } from "./Identification1";
import { CouponList1 } from "./CouponList1";

/**
 * icw
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface Icw1 {
    /** carrier */
    carrier?: Carrier2;
    /** identification */
    identification?: Identification1;
    /** couponList[] */
    couponList?: Array<CouponList1>;
}
