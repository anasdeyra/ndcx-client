import { Issuer1 } from "./Issuer1";
import { Remarks1 } from "./Remarks1";
import { OrderAssociations } from "./OrderAssociations";

/**
 * Promotion
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Promotion1 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:anyURI */
    Link?: string;
    /** Issuer */
    Issuer?: Issuer1;
    /** Remarks */
    Remarks?: Remarks1;
    /** xs:string */
    VoucherOwner?: string;
    /** Associations */
    Associations?: OrderAssociations;
}
