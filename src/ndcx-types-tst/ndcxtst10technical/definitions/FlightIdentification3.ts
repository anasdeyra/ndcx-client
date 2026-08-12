
/**
 * flightIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRR_11_1_1A`
 */
export interface FlightIdentification3 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    flightNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    operationalSuffix?: string;
}
