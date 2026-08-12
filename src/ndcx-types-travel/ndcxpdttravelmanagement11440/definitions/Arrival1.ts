import { Terminal1 } from "./Terminal1";

/**
 * Arrival
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Arrival1 {
    /** AirportCitySimpleType|xsd:string|length */
    AirportCode?: string;
    /** xsd:date */
    Date?: Date;
    /** TimeSimpleType|xsd:string|length,pattern */
    Time?: string;
    /** xsd:integer */
    ChangeOfDay?: number;
    /** ProperNameSimpleType|xsd:string|maxLength */
    AirportName?: string;
    /** Terminal */
    Terminal?: Terminal1;
}
