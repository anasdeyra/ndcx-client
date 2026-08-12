
/**
 * flightIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FlightIdentification {
    /** NumericInteger_Length1To4|xs:integer|pattern */
    flightNumber?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    operationalSuffix?: string;
}
