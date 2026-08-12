import { AugPointAssoc } from "./AugPointAssoc";
import { NamedAssocs } from "./NamedAssocs";

/** List */
export interface List {
    /** AugPointAssoc[] */
    AugPointAssoc?: Array<AugPointAssoc>;
    /** NamedAssocs */
    NamedAssocs?: NamedAssocs;
}
