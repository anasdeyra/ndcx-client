import { AirportAmount5 } from "./AirportAmount5";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CollectionPoint5 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount5;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
