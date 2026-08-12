import { AirportAmount6 } from "./AirportAmount6";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CollectionPoint6 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount6;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
