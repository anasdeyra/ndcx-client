
/**
 * numberDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface NumberDetail {
    /** NumericInteger_Length1To2|xs:integer|pattern */
    units?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitsQualifier?: string;
}
