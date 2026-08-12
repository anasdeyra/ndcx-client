import { AirportAmount10 } from "./AirportAmount10";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CollectionPoint10 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount10;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
