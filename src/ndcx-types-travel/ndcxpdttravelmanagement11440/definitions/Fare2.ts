import { FareDetail1 } from "./FareDetail1";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Fare2 {
    /** IATA_CodeType|xs:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail1;
}
