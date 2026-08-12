import { FareDetail5 } from "./FareDetail5";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Fare6 {
    /** IATA_CodeType|xs:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail5;
}
