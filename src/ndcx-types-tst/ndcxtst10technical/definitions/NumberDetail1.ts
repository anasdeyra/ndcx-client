
/**
 * numberDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface NumberDetail1 {
    /** NumericInteger_Length1To5|xs:integer|pattern */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
}
