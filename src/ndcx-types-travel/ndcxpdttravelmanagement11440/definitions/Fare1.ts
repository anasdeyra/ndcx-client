import { FareDetail } from "./FareDetail";

/**
 * Fare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Fare1 {
    /** IATA_CodeType|xsd:string|pattern */
    FareCode?: string;
    /** FareDetail */
    FareDetail?: FareDetail;
}
