import { CruiseBookingReferenceInfo } from "./CruiseBookingReferenceInfo";
import { BookingCompany } from "./BookingCompany";

/** bookingDetails */
export interface BookingDetails {
    /** cruiseBookingReferenceInfo */
    cruiseBookingReferenceInfo?: CruiseBookingReferenceInfo;
    /** bookingCompany */
    bookingCompany?: BookingCompany;
}
