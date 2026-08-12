
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryDetails6 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    amount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
}
