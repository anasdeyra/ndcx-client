import { ElementManagementPassenger } from "./ElementManagementPassenger";
import { PassengerData } from "./PassengerData";
import { EnhancedPassengerData } from "./EnhancedPassengerData";

/** travellerInfo */
export interface TravellerInfo {
    /** elementManagementPassenger */
    elementManagementPassenger?: ElementManagementPassenger;
    /** passengerData[] */
    passengerData?: Array<PassengerData>;
    /** enhancedPassengerData[] */
    enhancedPassengerData?: Array<EnhancedPassengerData>;
}
