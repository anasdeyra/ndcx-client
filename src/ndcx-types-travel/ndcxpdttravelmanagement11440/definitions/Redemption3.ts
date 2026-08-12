import { Unit3 } from "./Unit3";
import { Conversion12 } from "./Conversion12";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Redemption3 {
    /** Unit */
    Unit?: Unit3;
    /** xs:integer */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion12;
}
