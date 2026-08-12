
/**
 * legDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface LegDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    equipment?: string;
    /** NumericInteger_Length1To6|xs:integer|pattern */
    duration?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    complexingFlightIndicator?: string;
}
