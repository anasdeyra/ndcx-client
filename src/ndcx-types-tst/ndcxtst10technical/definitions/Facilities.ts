
/**
 * facilities
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Facilities {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    entertainement?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    entertainementDescription?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    productQualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    productExtensionCode?: Array<string>;
}
