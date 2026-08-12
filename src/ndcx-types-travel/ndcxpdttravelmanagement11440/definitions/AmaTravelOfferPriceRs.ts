import { PayloadAttributes1 } from "./PayloadAttributes1";
import { Response } from "./Response";
import { Error } from "./Error";

/** AMA_TravelOfferPriceRS */
export interface AmaTravelOfferPriceRs {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes1;
    /** Response */
    Response?: Response;
    /** Error[] */
    Error?: Array<Error>;
}
