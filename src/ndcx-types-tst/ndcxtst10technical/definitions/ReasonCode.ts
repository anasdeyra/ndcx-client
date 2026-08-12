import { ReasonCodes } from "./ReasonCodes";
import { ReasonCodeComment } from "./ReasonCodeComment";

/** reasonCode */
export interface ReasonCode {
    /** reasonCodes */
    reasonCodes?: ReasonCodes;
    /** reasonCodeComment[] */
    reasonCodeComment?: Array<ReasonCodeComment>;
}
