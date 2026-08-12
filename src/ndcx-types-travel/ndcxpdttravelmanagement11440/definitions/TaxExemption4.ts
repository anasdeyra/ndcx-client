import { Entities2 } from "./Entities2";
import { Territories2 } from "./Territories2";
import { Countries2 } from "./Countries2";
import { Tax12 } from "./Tax12";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TaxExemption4 {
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
    Entities?: Entities2;
    /** Territories */
    Territories?: Territories2;
    /** Countries */
    Countries?: Countries2;
    /** Tax[] */
    Tax?: Array<Tax12>;
}
