import { StayingInfo } from "./StayingInfo";
import { TransportationInfo } from "./TransportationInfo";
import { BookingDurationInfo } from "./BookingDurationInfo";
import { EquipmentInfo } from "./EquipmentInfo";
import { RoomMealPlanInfo } from "./RoomMealPlanInfo";

/** transportationDetails */
export interface TransportationDetails {
    /** departureInfo */
    departureInfo?: StayingInfo;
    /** arrivalInfo */
    arrivalInfo?: StayingInfo;
    /** transportationInfo */
    transportationInfo?: TransportationInfo;
    /** transportationDuration */
    transportationDuration?: BookingDurationInfo;
    /** equipmentInfo */
    equipmentInfo?: EquipmentInfo;
    /** transportationMealPlanInfo */
    transportationMealPlanInfo?: RoomMealPlanInfo;
}
