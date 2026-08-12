import { AirportAmount } from "./AirportAmount";

/**
 * CollectionPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CollectionPoint {
    /** CurrencySimpleType|xsd:string|pattern */
    CurrCode?: string;
    /** AirportAmount */
    AirportAmount?: AirportAmount;
    /** AirportCitySimpleType|xsd:string|length */
    AirportCode?: string;
}
