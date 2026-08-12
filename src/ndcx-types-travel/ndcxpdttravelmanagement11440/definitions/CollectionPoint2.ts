import { AirportAmount2 } from "./AirportAmount2";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CollectionPoint2 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount2;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
