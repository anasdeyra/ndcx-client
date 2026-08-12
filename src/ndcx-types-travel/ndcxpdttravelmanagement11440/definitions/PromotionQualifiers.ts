import { Issuer } from "./Issuer";
import { Remarks } from "./Remarks";

/**
 * PromotionQualifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PromotionQualifiers {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** xsd:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer;
    /** Remarks */
    Remarks?: Remarks;
    /** xsd:string */
    VoucherOwner?: string;
}
