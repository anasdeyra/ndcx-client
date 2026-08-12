import { AirportAmount13 } from "./AirportAmount13";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface CollectionPoint13 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount13;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
