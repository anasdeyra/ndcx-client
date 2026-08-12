import { BookingSummaryInfo } from "./BookingSummaryInfo";
import { BookingDurationInfo } from "./BookingDurationInfo";
import { AccomodationDetails } from "./AccomodationDetails";
import { VehiculeDetails } from "./VehiculeDetails";
import { TransportationDetails } from "./TransportationDetails";
import { ProductBcsDetails } from "./ProductBcsDetails";

/** serviceDetails */
export interface ServiceDetails2 {
    /** serviceInfo */
    serviceInfo?: BookingSummaryInfo;
    /** serviceDurationInfo */
    serviceDurationInfo?: BookingDurationInfo;
    /** accomodationDetails[] */
    accomodationDetails?: Array<AccomodationDetails>;
    /** vehiculeDetails */
    vehiculeDetails?: VehiculeDetails;
    /** transportationDetails[] */
    transportationDetails?: Array<TransportationDetails>;
    /** productBCSDetails */
    productBCSDetails?: ProductBcsDetails;
}
