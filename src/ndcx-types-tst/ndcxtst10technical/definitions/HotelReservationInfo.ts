import { HotelPropertyInfo } from "./HotelPropertyInfo";
import { CompanyIdentification2 } from "./CompanyIdentification2";
import { RequestedDates } from "./RequestedDates";
import { RoomRateDetails } from "./RoomRateDetails";
import { ItineraryReservationInfo } from "./ItineraryReservationInfo";
import { RoomstayIndex } from "./RoomstayIndex";
import { BookingSource } from "./BookingSource";
import { BillableInfo } from "./BillableInfo";
import { CustomerInfo } from "./CustomerInfo";
import { FrequentTravellerInfo1 } from "./FrequentTravellerInfo1";
import { GuaranteeOrDeposit } from "./GuaranteeOrDeposit";
import { TextOptions } from "./TextOptions";
import { InsuranceMonetaryInformation } from "./InsuranceMonetaryInformation";
import { WrittenConfirmationContact } from "./WrittenConfirmationContact";
import { WrittenConfirmationInfo } from "./WrittenConfirmationInfo";
import { DocumentInformationDetails } from "./DocumentInformationDetails";
import { ArrivalFlightDetails } from "./ArrivalFlightDetails";
import { BookingIndicator } from "./BookingIndicator";

/** hotelReservationInfo */
export interface HotelReservationInfo {
    /** hotelPropertyInfo */
    hotelPropertyInfo?: HotelPropertyInfo;
    /** companyIdentification */
    companyIdentification?: CompanyIdentification2;
    /** requestedDates */
    requestedDates?: RequestedDates;
    /** roomRateDetails */
    roomRateDetails?: RoomRateDetails;
    /** cancelOrConfirmNbr[] */
    cancelOrConfirmNbr?: Array<ItineraryReservationInfo>;
    /** roomstayIndex */
    roomstayIndex?: RoomstayIndex;
    /** bookingSource */
    bookingSource?: BookingSource;
    /** billableInfo */
    billableInfo?: BillableInfo;
    /** customerInfo */
    customerInfo?: CustomerInfo;
    /** frequentTravellerInfo */
    frequentTravellerInfo?: FrequentTravellerInfo1;
    /** guaranteeOrDeposit */
    guaranteeOrDeposit?: GuaranteeOrDeposit;
    /** textOptions[] */
    textOptions?: Array<TextOptions>;
    /** savingAmountInfo */
    savingAmountInfo?: InsuranceMonetaryInformation;
    /** writtenConfirmationContact */
    writtenConfirmationContact?: WrittenConfirmationContact;
    /** writtenConfirmationInfo */
    writtenConfirmationInfo?: WrittenConfirmationInfo;
    /** documentInformationDetails */
    documentInformationDetails?: DocumentInformationDetails;
    /** arrivalFlightDetails */
    arrivalFlightDetails?: ArrivalFlightDetails;
    /** bookingIndicator */
    bookingIndicator?: BookingIndicator;
}
