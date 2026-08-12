
/**
 * product
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Product2 {
    /** Date_DDMMYY|xs:string|pattern */
    depDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    depTime?: string;
    /** Date_DDMMYY|xs:string|pattern */
    arrDate?: string;
    /** Time24Extended_HHMM|xs:string|pattern */
    arrTime?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    dayChangeIndicator?: string;
}
