import { RoomInfo } from "./RoomInfo";
import { PassengerAssocation } from "./PassengerAssocation";
import { RoomMealPlanInfo } from "./RoomMealPlanInfo";
import { OccupancynInfo } from "./OccupancynInfo";

/** accomodationDetails */
export interface AccomodationDetails {
    /** roomInfo */
    roomInfo?: RoomInfo;
    /** passengerAssociation[] */
    passengerAssociation?: Array<PassengerAssocation>;
    /** roomMealPlanInfo */
    roomMealPlanInfo?: RoomMealPlanInfo;
    /** occupancynInfo */
    occupancynInfo?: OccupancynInfo;
}
