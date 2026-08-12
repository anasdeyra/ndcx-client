import { StructuredAddress3 } from "./StructuredAddress3";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Location10 {
    /** AirportCitySimpleType|xs:string|length */
    AirportCode?: string;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress3;
}
