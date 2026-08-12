import { CouponType2 } from "./CouponType2";

/**
 * ServiceCoupon
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ServiceCoupon2 {
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** IATA_CodeType|xs:string|pattern */
    FeeBasis?: string;
    /** CouponType */
    CouponType?: CouponType2;
}
