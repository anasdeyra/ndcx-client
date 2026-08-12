import { AirportAmount4 } from "./AirportAmount4";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CollectionPoint4 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount4;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
