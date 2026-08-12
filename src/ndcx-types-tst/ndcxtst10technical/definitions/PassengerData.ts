import { TravellerInformation } from "./TravellerInformation";
import { DateOfBirth } from "./DateOfBirth";

/** passengerData */
export interface PassengerData {
    /** travellerInformation */
    travellerInformation?: TravellerInformation;
    /** dateOfBirth */
    dateOfBirth?: DateOfBirth;
}
