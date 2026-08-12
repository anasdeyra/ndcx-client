
/**
 * optionElementInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OptionElementInfo {
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    mainOffice?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    queue?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    category?: string;
    /** AlphaNumericString_Length1To61|xs:string|minLength,maxLength */
    freetext?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
}
