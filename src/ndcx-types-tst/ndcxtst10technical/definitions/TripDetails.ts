
/**
 * tripDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TripDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    flexibilityQualifier?: string;
    /** NumericInteger_Length1To6|xs:integer|pattern */
    tripInterval?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    tripDuration?: string;
}
