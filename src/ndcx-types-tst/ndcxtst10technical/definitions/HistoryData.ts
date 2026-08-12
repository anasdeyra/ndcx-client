
/**
 * historyData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface HistoryData {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    previousRecord?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    currentRecord?: string;
    /** AlphaString_Length1To2|xs:string|minLength,maxLength */
    elementType?: string;
    /** AlphaNumericString_Length1To255|xs:string|minLength,maxLength */
    elementData?: string;
}
