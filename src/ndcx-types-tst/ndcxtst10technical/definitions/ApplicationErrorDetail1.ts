
/**
 * applicationErrorDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ApplicationErrorDetail1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    error?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codeListQualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    agency?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    priceType?: Array<string>;
    /** AlphaNumericString_Length1To40|xs:string|minLength,maxLength */
    wrntitle?: string;
}
