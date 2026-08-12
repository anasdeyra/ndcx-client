
/**
 * feeId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FeeId {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    feeType?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    feeIdNumber?: string;
}
