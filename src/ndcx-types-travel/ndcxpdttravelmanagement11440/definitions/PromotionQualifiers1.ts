import { Issuer3 } from "./Issuer3";
import { Remarks4 } from "./Remarks4";

/**
 * PromotionQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PromotionQualifiers1 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer3;
    /** Remarks */
    Remarks?: Remarks4;
    /** xs:string */
    VoucherOwner?: string;
}
