import { TravellerNameInfo } from "./TravellerNameInfo";
import { OtherPaxNamesDetails } from "./OtherPaxNamesDetails";

/**
 * enhancedTravellerInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface EnhancedTravellerInformation {
    /** travellerNameInfo */
    travellerNameInfo?: TravellerNameInfo;
    /** otherPaxNamesDetails[] */
    otherPaxNamesDetails?: Array<OtherPaxNamesDetails>;
}
