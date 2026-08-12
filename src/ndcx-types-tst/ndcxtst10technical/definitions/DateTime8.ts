
/**
 * dateTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DateTime8 {
    /** Year_YYYY|xs:string|pattern */
    year?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    month?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    day?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    hour?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    minutes?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    seconds?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    milliseconds?: string;
}
