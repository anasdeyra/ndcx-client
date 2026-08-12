import { Entities6 } from "./Entities6";
import { Territories6 } from "./Territories6";
import { Countries6 } from "./Countries6";
import { Tax24 } from "./Tax24";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface TaxExemption9 {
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
    /** xs:decimal */
    Total?: number;
    /** Entities */
    Entities?: Entities6;
    /** Territories */
    Territories?: Territories6;
    /** Countries */
    Countries?: Countries6;
    /** Tax[] */
    Tax?: Array<Tax24>;
}
