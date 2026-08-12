
/**
 * flightIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FlightIdentification2 {
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    flightNumber?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    bookingClass?: string;
}
