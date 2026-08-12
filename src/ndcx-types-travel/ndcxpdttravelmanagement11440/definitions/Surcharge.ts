import { Breakdown2 } from "./Breakdown2";

/**
 * Surcharge
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Surcharge {
    /** a */
    0?: string;
    /** n */
    1?: string;
    /** n */
    2?: string;
    /** o */
    3?: string;
    /** t */
    4?: string;
    /** a */
    5?: string;
    /** t */
    6?: string;
    /** i */
    7?: string;
    /** o */
    8?: string;
    /** n */
    9?: string;
    /** xsd:decimal */
    Total?: number;
    /** Breakdown */
    Breakdown?: Breakdown2;
}
