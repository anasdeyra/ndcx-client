
/**
 * taxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TaxDetails1 {
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    taxRate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    taxType?: Array<string>;
}
