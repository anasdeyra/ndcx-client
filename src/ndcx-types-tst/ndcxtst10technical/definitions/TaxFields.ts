
/**
 * taxFields
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TaxFields {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    taxIndicator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCurrency?: string;
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    taxAmount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxCountryCode?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    taxNatureCode?: string;
}
