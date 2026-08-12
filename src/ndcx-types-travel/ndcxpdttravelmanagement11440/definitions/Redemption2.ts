import { Unit2 } from "./Unit2";
import { Conversion9 } from "./Conversion9";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Redemption2 {
    /** Unit */
    Unit?: Unit2;
    /** xs:integer */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion9;
}
