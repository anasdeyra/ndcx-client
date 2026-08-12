
/**
 * discountPenaltyDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface DiscountPenaltyDetails {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    function?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    amountType?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    amount?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    currency?: string;
}
