import { AirportAmount8 } from "./AirportAmount8";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CollectionPoint8 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount8;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
