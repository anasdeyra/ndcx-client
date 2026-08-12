import { AirportAmount12 } from "./AirportAmount12";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CollectionPoint12 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount12;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
