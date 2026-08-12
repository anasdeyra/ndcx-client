import { TargetOffice1 } from "./TargetOffice1";
import { QueueNumber2 } from "./QueueNumber2";
import { CategoryDetails2 } from "./CategoryDetails2";
import { PlacementDate } from "./PlacementDate";

/** targetDetails */
export interface TargetDetails {
    /** targetOffice */
    targetOffice?: TargetOffice1;
    /** queueNumber */
    queueNumber?: QueueNumber2;
    /** categoryDetails */
    categoryDetails?: CategoryDetails2;
    /** placementDate */
    placementDate?: PlacementDate;
}
