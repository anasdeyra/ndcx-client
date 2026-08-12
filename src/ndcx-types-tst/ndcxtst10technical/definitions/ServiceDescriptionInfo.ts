import { ServiceRequirementsInfo } from "./ServiceRequirementsInfo";
import { SeatDetails } from "./SeatDetails";

/**
 * serviceDescriptionInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ServiceDescriptionInfo {
    /** serviceRequirementsInfo */
    serviceRequirementsInfo?: ServiceRequirementsInfo;
    /** seatDetails[] */
    seatDetails?: Array<SeatDetails>;
}
