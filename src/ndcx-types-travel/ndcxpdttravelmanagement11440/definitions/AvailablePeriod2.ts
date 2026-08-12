import { Earliest2 } from "./Earliest2";
import { Latest2 } from "./Latest2";

/**
 * AvailablePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface AvailablePeriod2 {
    /** Earliest */
    Earliest?: Earliest2;
    /** Latest */
    Latest?: Latest2;
}
