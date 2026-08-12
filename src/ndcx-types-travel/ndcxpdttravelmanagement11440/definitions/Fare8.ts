import { FareDetail6 } from "./FareDetail6";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Fare8 {
    /** IATA_CodeType|xs:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail6;
}
