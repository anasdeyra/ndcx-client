import { Row6 } from "./Row6";
import { Characteristics3 } from "./Characteristics3";
import { Associations11 } from "./Associations11";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Location15 {
    /** xs:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row6;
    /** Characteristics */
    Characteristics?: Characteristics3;
    /** Associations */
    Associations?: Associations11;
}
