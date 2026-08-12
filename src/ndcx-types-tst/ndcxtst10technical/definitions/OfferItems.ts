import { OfferItemDetails } from "./OfferItemDetails";
import { Ref } from "./Ref";
import { EmdPaxReference } from "./EmdPaxReference";

/** offerItems */
export interface OfferItems {
    /** offerItemDetails */
    offerItemDetails?: OfferItemDetails;
    /** references[] */
    references?: Array<Ref>;
    /** paxReference[] */
    paxReference?: Array<EmdPaxReference>;
}
