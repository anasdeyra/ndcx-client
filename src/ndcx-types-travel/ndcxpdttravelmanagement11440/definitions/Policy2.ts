import { AugPointAssocs2 } from "./AugPointAssocs2";
import { Nodes2 } from "./Nodes2";
import { Descriptions6 } from "./Descriptions6";
import { Metadata8 } from "./Metadata8";

/**
 * Policy
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Policy2 {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs2;
    /** Nodes */
    Nodes?: Nodes2;
    /** Descriptions */
    Descriptions?: Descriptions6;
    /** Metadata */
    Metadata?: Metadata8;
}
