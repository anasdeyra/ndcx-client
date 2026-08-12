import { PayloadAttributes5 } from "./PayloadAttributes5";
import { Party3 } from "./Party3";
import { Response2 } from "./Response2";
import { Errors } from "./Errors";

/** AMA_TravelOrderViewRS */
export interface AmaTravelOrderViewRs3 {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes5;
    /** Party */
    Party?: Party3;
    /** Response */
    Response?: Response2;
    /** Errors[] */
    Errors?: Array<Errors>;
}
