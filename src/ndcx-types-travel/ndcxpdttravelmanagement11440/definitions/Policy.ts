import { AugPointAssocs } from "./AugPointAssocs";
import { Nodes } from "./Nodes";
import { Descriptions1 } from "./Descriptions1";
import { Metadata1 } from "./Metadata1";

/** Policy */
export interface Policy {
    /** AugPointAssocs */
    AugPointAssocs?: AugPointAssocs;
    /** Nodes */
    Nodes?: Nodes;
    /** Descriptions */
    Descriptions?: Descriptions1;
    /** Metadata */
    Metadata?: Metadata1;
}
