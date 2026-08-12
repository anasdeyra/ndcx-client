import { AugPointAssocs1 } from "./AugPointAssocs1";
import { Nodes1 } from "./Nodes1";
import { Descriptions4 } from "./Descriptions4";
import { Metadata5 } from "./Metadata5";

/**
 * Policy
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Policy1 {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs1;
    /** Nodes */
    Nodes?: Nodes1;
    /** Descriptions */
    Descriptions?: Descriptions4;
    /** Metadata */
    Metadata?: Metadata5;
}
