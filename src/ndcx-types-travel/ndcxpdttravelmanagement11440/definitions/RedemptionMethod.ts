import { Certificates } from "./Certificates";

/**
 * RedemptionMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface RedemptionMethod {
    /** Certificates */
    Certificates?: Certificates;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    MemberNumber?: string;
    /** xs:long */
    RedemptionQuantity?: number;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    PromotionCode?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    PromoVendorCode?: Array<string>;
}
