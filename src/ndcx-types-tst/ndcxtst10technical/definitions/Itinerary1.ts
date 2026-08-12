import { RequestedSegmentRef } from "./RequestedSegmentRef";
import { DepartureLocalization } from "./DepartureLocalization";
import { ArrivalLocalization } from "./ArrivalLocalization";
import { TimeDetails } from "./TimeDetails";
import { GroupOfFlights1 } from "./GroupOfFlights1";

/** itinerary */
export interface Itinerary1 {
    /** requestedSegmentRef */
    requestedSegmentRef?: RequestedSegmentRef;
    /** departureLocalization */
    departureLocalization?: DepartureLocalization;
    /** arrivalLocalization */
    arrivalLocalization?: ArrivalLocalization;
    /** timeDetails */
    timeDetails?: TimeDetails;
    /** groupOfFlights[] */
    groupOfFlights?: Array<GroupOfFlights1>;
}
