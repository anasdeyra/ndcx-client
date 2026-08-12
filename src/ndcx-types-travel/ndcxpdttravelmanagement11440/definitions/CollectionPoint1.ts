import { AirportAmount1 } from "./AirportAmount1";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CollectionPoint1 {
    /** CurrencySimpleType|xsd:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount1;
    /** AirportCitySimpleType|xsd:string|length */
    AirportCode?: string;
}
