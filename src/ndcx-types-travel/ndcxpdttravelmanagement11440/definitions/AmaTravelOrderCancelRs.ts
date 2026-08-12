import { PayloadAttributes3 } from "./PayloadAttributes3";
import { Response1 } from "./Response1";
import { Error1 } from "./Error1";

/** AMA_TravelOrderCancelRS */
export interface AmaTravelOrderCancelRs {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes3;
    /** Response */
    Response?: Response1;
    /** Error[] */
    Error?: Array<Error1>;
}
