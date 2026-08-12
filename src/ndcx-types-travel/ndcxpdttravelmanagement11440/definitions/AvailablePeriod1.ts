import { Earliest1 } from "./Earliest1";
import { Latest1 } from "./Latest1";

/**
 * AvailablePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AvailablePeriod1 {
    /** Earliest */
    Earliest?: Earliest1;
    /** Latest */
    Latest?: Latest1;
}
