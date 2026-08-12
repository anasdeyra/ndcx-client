
/**
 * dateTimeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface DateTimeDetails2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    time?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier2?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    reserved1?: string;
    /** AlphaNumericString_Length3To5|xs:string|minLength,maxLength */
    reserved2?: string;
}
