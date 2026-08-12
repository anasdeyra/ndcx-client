import { AirportAmount7 } from "./AirportAmount7";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CollectionPoint7 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount7;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
