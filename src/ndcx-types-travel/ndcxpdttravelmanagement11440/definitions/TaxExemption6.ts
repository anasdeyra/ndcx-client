import { Entities4 } from "./Entities4";
import { Territories4 } from "./Territories4";
import { Countries4 } from "./Countries4";
import { Tax16 } from "./Tax16";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface TaxExemption6 {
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
    Entities?: Entities4;
    /** Territories */
    Territories?: Territories4;
    /** Countries */
    Countries?: Countries4;
    /** Tax[] */
    Tax?: Array<Tax16>;
}
