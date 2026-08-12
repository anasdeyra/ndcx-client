import { Arrival5 } from "./Arrival5";
import { Departure3 } from "./Departure3";

/**
 * OriginDestFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface OriginDestFilterCriteria {
    /** Arrival */
    Arrival?: Arrival5;
    /** Departure */
    Departure?: Departure3;
}
