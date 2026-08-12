
/**
 * stopDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface StopDetails2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    dateQualifier?: string;
    /** Date_DDMMYY|xs:string|pattern */
    date?: string;
    /** Time24_HHMM|xs:string|pattern */
    firstTime?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    equipementType?: string;
    /** AlphaNumericString_Length3To5|xs:string|minLength,maxLength */
    locationId?: string;
}
