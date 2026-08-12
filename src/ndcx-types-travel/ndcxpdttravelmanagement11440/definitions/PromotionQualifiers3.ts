import { Issuer5 } from "./Issuer5";
import { Remarks6 } from "./Remarks6";

/**
 * PromotionQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PromotionQualifiers3 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer5;
    /** Remarks */
    Remarks?: Remarks6;
    /** xs:string */
    VoucherOwner?: string;
}
