import { PenDisInformation } from "./PenDisInformation";
import { PaxSegReference } from "./PaxSegReference";

/** passengerInformation */
export interface PassengerInformation {
    /** penDisInformation */
    penDisInformation?: PenDisInformation;
    /** passengerReference */
    passengerReference?: PaxSegReference;
}
