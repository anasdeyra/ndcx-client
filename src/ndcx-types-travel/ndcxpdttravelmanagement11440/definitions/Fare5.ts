import { FareDetail4 } from "./FareDetail4";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Fare5 {
    /** IATA_CodeType|xs:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail4;
}
