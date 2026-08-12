import { ItineraryReservationInfo } from "./ItineraryReservationInfo";
import { SecurityInformation1 } from "./SecurityInformation1";

/** referencedRecord */
export interface ReferencedRecord {
    /** referencedReservationInfo */
    referencedReservationInfo?: ItineraryReservationInfo;
    /** securityInformation */
    securityInformation?: SecurityInformation1;
}
