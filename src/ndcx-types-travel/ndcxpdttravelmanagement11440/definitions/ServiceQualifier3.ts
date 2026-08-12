import { Encoding3 } from "./Encoding3";
import { Fulfillment7 } from "./Fulfillment7";
import { Associations14 } from "./Associations14";

/**
 * ServiceQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ServiceQualifier3 {
    /** Encoding */
    Encoding?: Encoding3;
    /** Fulfillment */
    Fulfillment?: Fulfillment7;
    /** Associations */
    Associations?: Associations14;
    /** xs:boolean */
    Include?: boolean;
}
