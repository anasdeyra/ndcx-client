import { RequestedSegmentRef1 } from "./RequestedSegmentRef1";
import { ItineraryAmounts } from "./ItineraryAmounts";
import { Reference } from "./Reference";

/** recommandationSegmentsFareDetails */
export interface RecommandationSegmentsFareDetails {
    /** recommendationSegRef */
    recommendationSegRef?: RequestedSegmentRef1;
    /** segmentMonetaryInformation */
    segmentMonetaryInformation?: ItineraryAmounts;
    /** reference */
    reference?: Reference;
}
