import { SequenceNumberInfo } from "./SequenceNumberInfo";
import { StatusInfo1 } from "./StatusInfo1";
import { TourDescriptionInfo } from "./TourDescriptionInfo";
import { BookingReferenceInfo } from "./BookingReferenceInfo";
import { PassengerAssocation } from "./PassengerAssocation";
import { ServiceDetails2 } from "./ServiceDetails2";

/**
 * tourProductDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TourProductDetails {
    /** sequenceNumberInfo */
    sequenceNumberInfo?: SequenceNumberInfo;
    /** statusQuantityInfo */
    statusQuantityInfo?: StatusInfo1;
    /** productInfo */
    productInfo?: TourDescriptionInfo;
    /** confirmationInfo */
    confirmationInfo?: BookingReferenceInfo;
    /** passengerAssociation[] */
    passengerAssociation?: Array<PassengerAssocation>;
    /** serviceDetails[] */
    serviceDetails?: Array<ServiceDetails2>;
}
