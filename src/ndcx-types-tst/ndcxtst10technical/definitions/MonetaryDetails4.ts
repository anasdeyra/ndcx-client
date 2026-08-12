
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MonetaryDetails4 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** NumericDecimal_Length1To35|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    location?: string;
}
