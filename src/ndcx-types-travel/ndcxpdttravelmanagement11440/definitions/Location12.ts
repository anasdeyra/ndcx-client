import { StructuredAddress4 } from "./StructuredAddress4";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Location12 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress4;
}
