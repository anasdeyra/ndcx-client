import { CouponType1 } from "./CouponType1";

/**
 * ServiceCoupon
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ServiceCoupon1 {
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** IATA_CodeType|xs:string|pattern */
    FeeBasis?: string;
    /** CouponType */
    CouponType?: CouponType1;
}
