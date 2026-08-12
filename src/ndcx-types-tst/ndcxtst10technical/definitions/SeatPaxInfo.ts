import { SeatPaxDetails } from "./SeatPaxDetails";
import { OpenSegment } from "./OpenSegment";
import { CrossRef } from "./CrossRef";

/** seatPaxInfo */
export interface SeatPaxInfo {
    /** seatPaxDetails */
    seatPaxDetails?: SeatPaxDetails;
    /** seatPaxIndicator */
    seatPaxIndicator?: OpenSegment;
    /** crossRef */
    crossRef?: CrossRef;
}
