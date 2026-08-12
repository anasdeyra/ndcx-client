import { Issuer2 } from "./Issuer2";
import { Remarks1 } from "./Remarks1";

/**
 * PromoCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PromoCode {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer2;
    /** Remarks */
    Remarks?: Remarks1;
    /** xs:string */
    VoucherOwner?: string;
}
