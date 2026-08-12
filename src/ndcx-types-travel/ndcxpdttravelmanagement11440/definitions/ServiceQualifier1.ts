import { Encoding1 } from "./Encoding1";
import { Fulfillment3 } from "./Fulfillment3";
import { Associations9 } from "./Associations9";

/**
 * ServiceQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ServiceQualifier1 {
    /** Encoding */
    Encoding?: Encoding1;
    /** Fulfillment */
    Fulfillment?: Fulfillment3;
    /** Associations */
    Associations?: Associations9;
    /** xs:boolean */
    Include?: boolean;
}
