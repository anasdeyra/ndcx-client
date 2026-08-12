import { Entities5 } from "./Entities5";
import { Territories5 } from "./Territories5";
import { Countries5 } from "./Countries5";
import { Tax21 } from "./Tax21";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface TaxExemption8 {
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
    Entities?: Entities5;
    /** Territories */
    Territories?: Territories5;
    /** Countries */
    Countries?: Countries5;
    /** Tax[] */
    Tax?: Array<Tax21>;
}
