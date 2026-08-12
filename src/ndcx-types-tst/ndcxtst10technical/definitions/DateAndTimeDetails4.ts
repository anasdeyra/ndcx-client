
/**
 * dateAndTimeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DateAndTimeDetails4 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
}
