
/**
 * flightDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FlightDate1 {
    /** Date_DDMMYY|xs:string|pattern */
    departureDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    departureTime?: string;
    /** Date_DDMMYY|xs:string|pattern */
    arrivalDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    arrivalTime?: string;
}
