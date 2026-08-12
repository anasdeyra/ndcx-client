import { Response } from "./Response";
import { ErrorMessageText } from "./ErrorMessageText";
import { Offers } from "./Offers";

/** offersGroup */
export interface OffersGroup {
    /** response */
    response?: Response;
    /** warningMessage */
    warningMessage?: ErrorMessageText;
    /** offers[] */
    offers?: Array<Offers>;
}
