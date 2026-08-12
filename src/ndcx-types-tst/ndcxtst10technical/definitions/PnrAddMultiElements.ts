import { ReservationInfo1 } from "./ReservationInfo1";
import { PnrActions } from "./PnrActions";
import { TravellerInfo } from "./TravellerInfo";
import { OriginDestinationDetails } from "./OriginDestinationDetails";
import { DataElementsMaster } from "./DataElementsMaster";

/** PNR_AddMultiElements */
export interface PnrAddMultiElements {
    /** reservationInfo */
    reservationInfo?: ReservationInfo1;
    /** pnrActions */
    pnrActions?: PnrActions;
    /** travellerInfo[] */
    travellerInfo?: Array<TravellerInfo>;
    /** originDestinationDetails[] */
    originDestinationDetails?: Array<OriginDestinationDetails>;
    /** dataElementsMaster */
    dataElementsMaster?: DataElementsMaster;
}
