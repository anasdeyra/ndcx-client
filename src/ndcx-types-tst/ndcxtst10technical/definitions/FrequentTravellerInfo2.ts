import { FrequentTraveler } from "./FrequentTraveler";
import { PriorityDetails } from "./PriorityDetails";
import { RedemptionInformation } from "./RedemptionInformation";

/**
 * frequentTravellerInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FrequentTravellerInfo2 {
    /** frequentTraveler */
    frequentTraveler?: FrequentTraveler;
    /** priorityDetails[] */
    priorityDetails?: Array<PriorityDetails>;
    /** redemptionInformation */
    redemptionInformation?: RedemptionInformation;
}
