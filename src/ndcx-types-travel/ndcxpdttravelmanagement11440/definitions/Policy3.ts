import { AugPointAssocs3 } from "./AugPointAssocs3";
import { Nodes3 } from "./Nodes3";
import { Descriptions8 } from "./Descriptions8";
import { Metadata11 } from "./Metadata11";

/**
 * Policy
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Policy3 {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs3;
    /** Nodes */
    Nodes?: Nodes3;
    /** Descriptions */
    Descriptions?: Descriptions8;
    /** Metadata */
    Metadata?: Metadata11;
}
