import { TravellerNameInfo1 } from "./TravellerNameInfo1";
import { OtherPaxNamesDetails1 } from "./OtherPaxNamesDetails1";

/**
 * enhancedTravellerInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface EnhancedTravellerInformation1 {
    /** travellerNameInfo */
    travellerNameInfo?: TravellerNameInfo1;
    /** otherPaxNamesDetails[] */
    otherPaxNamesDetails?: Array<OtherPaxNamesDetails1>;
}
