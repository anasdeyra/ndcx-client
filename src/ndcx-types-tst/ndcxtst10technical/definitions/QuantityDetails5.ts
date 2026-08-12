
/**
 * quantityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface QuantityDetails5 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    value?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unit?: string;
}
