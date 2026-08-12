
/**
 * dateAndTimeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DateAndTimeDetails5 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    date?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    time?: string;
}
