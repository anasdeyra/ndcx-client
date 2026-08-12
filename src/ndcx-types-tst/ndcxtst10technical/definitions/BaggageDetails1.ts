
/**
 * baggageDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BaggageDetails1 {
    /** NumericInteger_Length1To15|xs:integer|pattern */
    freeAllowance?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    quantityCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitQualifier?: string;
}
