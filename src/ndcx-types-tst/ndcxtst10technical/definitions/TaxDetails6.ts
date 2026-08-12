
/**
 * taxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface TaxDetails6 {
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    rate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
}
