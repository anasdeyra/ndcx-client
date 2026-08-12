import { FareDetail3 } from "./FareDetail3";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Fare3 {
    /** IATA_CodeType|xs:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail3;
}
