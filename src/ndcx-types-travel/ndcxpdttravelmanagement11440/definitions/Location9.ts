import { Row4 } from "./Row4";
import { Characteristics2 } from "./Characteristics2";
import { Associations8 } from "./Associations8";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Location9 {
    /** xs:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row4;
    /** Characteristics */
    Characteristics?: Characteristics2;
    /** Associations */
    Associations?: Associations8;
}
