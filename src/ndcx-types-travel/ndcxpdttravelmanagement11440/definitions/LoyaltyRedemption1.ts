import { Certificates1 } from "./Certificates1";

/** LoyaltyRedemption */
export interface LoyaltyRedemption1 {
    /** xs:long */
    RedemptionQuantity?: number;
    /** Certificates */
    Certificates?: Certificates1;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    MemberNumber?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    PromotionCode?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    PromoVendorCode?: Array<string>;
}
