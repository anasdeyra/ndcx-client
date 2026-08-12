import { BookingSummaryInfo } from "./BookingSummaryInfo";
import { BookingDurationInfo } from "./BookingDurationInfo";
import { StayingInfo } from "./StayingInfo";
import { TourDescriptionInfo } from "./TourDescriptionInfo";
import { BookingReferenceInfo } from "./BookingReferenceInfo";
import { StatusInfo1 } from "./StatusInfo1";
import { InsuranceIndication } from "./InsuranceIndication";
import { PassengerInfo1 } from "./PassengerInfo1";
import { ExpireInfo } from "./ExpireInfo";
import { BookingDescriptionInfo } from "./BookingDescriptionInfo";
import { SystemProviderInfo } from "./SystemProviderInfo";
import { TourOperatorInfo } from "./TourOperatorInfo";
import { BookingSource2 } from "./BookingSource2";
import { PassengerAssocation } from "./PassengerAssocation";
import { TourAccountDetails } from "./TourAccountDetails";
import { TourProductDetails } from "./TourProductDetails";

/**
 * tourInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TourInfo {
    /** bookingSummaryInfo */
    bookingSummaryInfo?: BookingSummaryInfo;
    /** bookingDurationInfo */
    bookingDurationInfo?: BookingDurationInfo;
    /** stayingInfo */
    stayingInfo?: StayingInfo;
    /** tourDescriptionInfo */
    tourDescriptionInfo?: TourDescriptionInfo;
    /** bookingReferenceInfo[] */
    bookingReferenceInfo?: Array<BookingReferenceInfo>;
    /** statusInfo */
    statusInfo?: StatusInfo1;
    /** insuranceIndication */
    insuranceIndication?: InsuranceIndication;
    /** passengerInfo[] */
    passengerInfo?: Array<PassengerInfo1>;
    /** expireInfo */
    expireInfo?: ExpireInfo;
    /** bookingDescriptionInfo[] */
    bookingDescriptionInfo?: Array<BookingDescriptionInfo>;
    /** systemProviderInfo */
    systemProviderInfo?: SystemProviderInfo;
    /** tourOperatorInfo[] */
    tourOperatorInfo?: Array<TourOperatorInfo>;
    /** bookingSource */
    bookingSource?: BookingSource2;
    /** passengerAssocation[] */
    passengerAssocation?: Array<PassengerAssocation>;
    /** tourAccountDetails */
    tourAccountDetails?: TourAccountDetails;
    /** tourProductDetails[] */
    tourProductDetails?: Array<TourProductDetails>;
}
