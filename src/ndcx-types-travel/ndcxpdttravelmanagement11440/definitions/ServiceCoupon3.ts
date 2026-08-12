import { CouponType3 } from "./CouponType3";

/**
 * ServiceCoupon
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ServiceCoupon3 {
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** IATA_CodeType|xs:string|pattern */
    FeeBasis?: string;
    /** CouponType */
    CouponType?: CouponType3;
}
