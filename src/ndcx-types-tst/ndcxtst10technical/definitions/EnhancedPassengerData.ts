import { EnhancedTravellerInformation } from "./EnhancedTravellerInformation";
import { DateOfBirth } from "./DateOfBirth";

/** enhancedPassengerData */
export interface EnhancedPassengerData {
    /** enhancedTravellerInformation */
    enhancedTravellerInformation?: EnhancedTravellerInformation;
    /** dateOfBirthInEnhancedPaxData */
    dateOfBirthInEnhancedPaxData?: DateOfBirth;
}
