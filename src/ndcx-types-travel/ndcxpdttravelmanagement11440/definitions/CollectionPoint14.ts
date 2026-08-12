import { AirportAmount14 } from "./AirportAmount14";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface CollectionPoint14 {
    /** CurrencySimpleType|xs:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount14;
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
}
