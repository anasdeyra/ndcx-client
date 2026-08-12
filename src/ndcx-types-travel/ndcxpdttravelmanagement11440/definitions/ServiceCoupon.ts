import { CouponType } from "./CouponType";

/**
 * ServiceCoupon
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceCoupon {
    /** IATA_CodeType|xsd:string|pattern */
    InstantPurchase?: string;
    /** IATA_CodeType|xsd:string|pattern */
    FeeBasis?: string;
    /** CouponType */
    CouponType?: CouponType;
}
