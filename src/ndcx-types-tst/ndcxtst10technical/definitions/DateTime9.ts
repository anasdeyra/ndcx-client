
/**
 * dateTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DateTime9 {
    /** Year_YYYY|xs:string|pattern */
    year?: string;
    /** Month_mM|xs:string|pattern */
    month?: string;
    /** Day_nN|xs:string|pattern */
    day?: string;
    /** Hour_hH|xs:string|pattern */
    hour?: string;
    /** Minute_mM|xs:string|pattern */
    minutes?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    seconds?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    milliseconds?: string;
}
