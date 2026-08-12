import { ServiceRequirementsInfo1 } from "./ServiceRequirementsInfo1";
import { SeatDetails1 } from "./SeatDetails1";

/**
 * serviceDescriptionInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ServiceDescriptionInfo1 {
    /** serviceRequirementsInfo */
    serviceRequirementsInfo?: ServiceRequirementsInfo1;
    /** seatDetails[] */
    seatDetails?: Array<SeatDetails1>;
}
