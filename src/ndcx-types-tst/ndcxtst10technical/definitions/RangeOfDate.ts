
/**
 * rangeOfDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface RangeOfDate {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rangeQualifier?: string;
    /** NumericInteger_Length1To6|xs:integer|pattern */
    dayInterval?: string;
    /** Time24_HHMM|xs:string|pattern */
    timeAtdestination?: string;
}
