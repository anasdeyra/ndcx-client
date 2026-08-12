
/**
 * flightDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FlightDate {
    /** Date_YYYYMMDD|xs:string|pattern */
    departureDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    departureTime?: string;
    /** Date_YYYYMMDD|xs:string|pattern */
    arrivalDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    arrivalTime?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    dateVariation?: string;
}
