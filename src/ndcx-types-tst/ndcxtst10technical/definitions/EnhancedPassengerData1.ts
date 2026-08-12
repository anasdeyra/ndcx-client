import { EnhancedTravellerInformation1 } from "./EnhancedTravellerInformation1";
import { GroupCounters } from "./GroupCounters";
import { DateOfBirth1 } from "./DateOfBirth1";

/** enhancedPassengerData */
export interface EnhancedPassengerData1 {
    /** enhancedTravellerInformation */
    enhancedTravellerInformation?: EnhancedTravellerInformation1;
    /** groupCountersInEnhancedPaxData */
    groupCountersInEnhancedPaxData?: GroupCounters;
    /** dateOfBirthInEnhancedPaxData */
    dateOfBirthInEnhancedPaxData?: DateOfBirth1;
}
