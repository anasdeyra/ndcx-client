
/**
 * couponDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CouponDetails {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    cpnNumber?: string;
    /** AlphaNumericString_Length1To60|xs:string|minLength,maxLength */
    cpnReferenceNumber?: string;
}
