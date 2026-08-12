import { CouponDetails3 } from "./CouponDetails3";

/**
 * couponInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface CouponInfo {
    /** couponDetails */
    couponDetails?: CouponDetails3;
    /** otherCouponDetails[] */
    otherCouponDetails?: Array<CouponDetails3>;
}
