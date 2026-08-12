
/**
 * taxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface TaxDetails {
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    rate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    indicator?: Array<string>;
}
