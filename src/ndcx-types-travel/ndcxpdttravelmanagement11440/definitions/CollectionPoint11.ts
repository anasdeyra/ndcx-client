import { AirportAmount11 } from "./AirportAmount11";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CollectionPoint11 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount11;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
