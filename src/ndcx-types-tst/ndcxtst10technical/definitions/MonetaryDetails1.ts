
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface MonetaryDetails1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    amount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    location?: string;
}
