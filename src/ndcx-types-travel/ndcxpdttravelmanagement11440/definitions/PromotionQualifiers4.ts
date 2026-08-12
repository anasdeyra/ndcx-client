import { Issuer6 } from "./Issuer6";
import { Remarks7 } from "./Remarks7";

/**
 * PromotionQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PromotionQualifiers4 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer6;
    /** Remarks */
    Remarks?: Remarks7;
    /** xs:string */
    VoucherOwner?: string;
}
