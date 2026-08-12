import { RequestedSegmentRef } from "./RequestedSegmentRef";
import { TravelFlightInfo1 } from "./TravelFlightInfo1";

/** airlineDistributionDetails */
export interface AirlineDistributionDetails {
    /** requestedSegmentRef */
    requestedSegmentRef?: RequestedSegmentRef;
    /** flightInfo */
    flightInfo?: TravelFlightInfo1;
}
