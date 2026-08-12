import { Entities } from "./Entities";
import { Territories } from "./Territories";
import { Countries } from "./Countries";
import { Tax2 } from "./Tax2";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface TaxExemption {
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
    /** Entities */
    Entities?: Entities;
    /** Territories */
    Territories?: Territories;
    /** Countries */
    Countries?: Countries;
    /** Tax[] */
    Tax?: Array<Tax2>;
}
