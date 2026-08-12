import { RequestedSegmentRef1 } from "./RequestedSegmentRef1";
import { GroupOfFares } from "./GroupOfFares";
import { ItineraryAmounts } from "./ItineraryAmounts";
import { Reference1 } from "./Reference1";
import { MajCabin } from "./MajCabin";

/** fareDetails */
export interface FareDetails3 {
    /** segmentRef */
    segmentRef?: RequestedSegmentRef1;
    /** groupOfFares[] */
    groupOfFares?: Array<GroupOfFares>;
    /** psgSegMonetaryInformation */
    psgSegMonetaryInformation?: ItineraryAmounts;
    /** reference */
    reference?: Reference1;
    /** majCabin[] */
    majCabin?: Array<MajCabin>;
}
