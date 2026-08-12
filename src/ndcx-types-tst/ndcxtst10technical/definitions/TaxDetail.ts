
/**
 * taxDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TaxDetail {
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    rate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    country?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    amountQualifier?: string;
}
