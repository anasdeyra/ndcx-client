
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MonetaryDetails3 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    amount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
}
