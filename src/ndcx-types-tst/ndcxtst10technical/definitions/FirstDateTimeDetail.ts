
/**
 * firstDateTimeDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FirstDateTimeDetail {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeQualifier?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeWindow?: string;
}
