import { RoomDetailsInformation } from "./RoomDetailsInformation";
import { NumberOfPassengers } from "./NumberOfPassengers";

/** roomInfoGroup */
export interface RoomInfoGroup {
    /** roomDetailsInformation */
    roomDetailsInformation?: RoomDetailsInformation;
    /** numberOfRooms */
    numberOfRooms?: NumberOfPassengers;
}
