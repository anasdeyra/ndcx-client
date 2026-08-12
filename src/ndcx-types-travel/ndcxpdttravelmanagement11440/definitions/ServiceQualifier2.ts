import { Encoding2 } from "./Encoding2";
import { Fulfillment6 } from "./Fulfillment6";
import { Associations12 } from "./Associations12";

/**
 * ServiceQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ServiceQualifier2 {
    /** Encoding */
    Encoding?: Encoding2;
    /** Fulfillment */
    Fulfillment?: Fulfillment6;
    /** Associations */
    Associations?: Associations12;
    /** xs:boolean */
    Include?: boolean;
}
