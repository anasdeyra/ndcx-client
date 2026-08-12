import { Equipment } from "./Equipment";

/**
 * StopLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface StopLocation {
    /** AirportCitySimpleType|xsd:string|length */
    AirportCode?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** xsd:date */
    ArrivalDate?: Date;
    /** TimeSimpleType|xsd:string|length,pattern */
    ArrivalTime?: string;
    /** xsd:date */
    DepartureDate?: Date;
    /** TimeSimpleType|xsd:string|length,pattern */
    DepartureTime?: string;
    /** Equipment */
    Equipment?: Equipment;
    /** xsd:duration */
    GroundTime?: string;
}
