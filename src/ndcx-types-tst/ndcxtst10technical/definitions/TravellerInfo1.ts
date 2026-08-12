import { ElementManagementPassenger1 } from "./ElementManagementPassenger1";
import { PassengerData1 } from "./PassengerData1";
import { EnhancedPassengerData1 } from "./EnhancedPassengerData1";
import { NameError } from "./NameError";

/** travellerInfo */
export interface TravellerInfo1 {
    /** elementManagementPassenger */
    elementManagementPassenger?: ElementManagementPassenger1;
    /** passengerData[] */
    passengerData?: Array<PassengerData1>;
    /** enhancedPassengerData[] */
    enhancedPassengerData?: Array<EnhancedPassengerData1>;
    /** nameError */
    nameError?: NameError;
}
