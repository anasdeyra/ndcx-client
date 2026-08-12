import { Entities7 } from "./Entities7";
import { Territories7 } from "./Territories7";
import { Countries7 } from "./Countries7";
import { Tax29 } from "./Tax29";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface TaxExemption11 {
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
    Entities?: Entities7;
    /** Territories */
    Territories?: Territories7;
    /** Countries */
    Countries?: Countries7;
    /** Tax[] */
    Tax?: Array<Tax29>;
}
