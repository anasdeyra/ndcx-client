import { AirportAmount3 } from "./AirportAmount3";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CollectionPoint3 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount3;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
