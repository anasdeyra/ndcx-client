import { PlacementOption } from "./PlacementOption";
import { TargetDetails } from "./TargetDetails";
import { RecordLocator } from "./RecordLocator";

/** Queue_PlacePNR */
export interface QueuePlacePnr {
    /** placementOption */
    placementOption?: PlacementOption;
    /** targetDetails[] */
    targetDetails?: Array<TargetDetails>;
    /** recordLocator */
    recordLocator?: RecordLocator;
}
