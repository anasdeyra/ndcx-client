import { OfferDetails } from "./OfferDetails";
import { TimeLimits } from "./TimeLimits";
import { OfferItems } from "./OfferItems";
import { CombinabilityIds } from "./CombinabilityIds";

/** offers */
export interface Offers {
    /** offerDetails */
    offerDetails?: OfferDetails;
    /** timeLimits */
    timeLimits?: TimeLimits;
    /** offerItems[] */
    offerItems?: Array<OfferItems>;
    /** combinabilityIds */
    combinabilityIds?: CombinabilityIds;
}
