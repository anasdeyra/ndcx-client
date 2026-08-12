import { AirportAmount9 } from "./AirportAmount9";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CollectionPoint9 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount9;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
