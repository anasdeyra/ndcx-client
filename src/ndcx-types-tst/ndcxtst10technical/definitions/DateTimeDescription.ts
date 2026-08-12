
/**
 * dateTimeDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface DateTimeDescription {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    dateTimeQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    dateTimeDetails?: string;
}
