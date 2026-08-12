import { Reference2 } from "./Reference2";
import { AmtGroup } from "./AmtGroup";
import { PsgInfo } from "./PsgInfo";

/** otherSolutions */
export interface OtherSolutions {
    /** reference */
    reference?: Reference2;
    /** amtGroup[] */
    amtGroup?: Array<AmtGroup>;
    /** psgInfo[] */
    psgInfo?: Array<PsgInfo>;
}
