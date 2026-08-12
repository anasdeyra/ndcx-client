import { Issuer4 } from "./Issuer4";
import { Remarks5 } from "./Remarks5";

/**
 * PromotionQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PromotionQualifiers2 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer4;
    /** Remarks */
    Remarks?: Remarks5;
    /** xs:string */
    VoucherOwner?: string;
}
