import { Earliest3 } from "./Earliest3";
import { Latest3 } from "./Latest3";

/**
 * AvailablePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface AvailablePeriod3 {
    /** Earliest */
    Earliest?: Earliest3;
    /** Latest */
    Latest?: Latest3;
}
