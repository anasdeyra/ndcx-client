import { Encoding4 } from "./Encoding4";
import { Fulfillment10 } from "./Fulfillment10";
import { Associations16 } from "./Associations16";

/**
 * ServiceQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ServiceQualifier4 {
    /** Encoding */
    Encoding?: Encoding4;
    /** Fulfillment */
    Fulfillment?: Fulfillment10;
    /** Associations */
    Associations?: Associations16;
    /** xs:boolean */
    Include?: boolean;
}
