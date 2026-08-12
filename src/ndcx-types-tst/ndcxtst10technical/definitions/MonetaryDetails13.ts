
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface MonetaryDetails13 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    amount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    location?: string;
}
