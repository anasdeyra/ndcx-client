
/**
 * dateAndTimeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface DateAndTimeDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    location?: string;
}
