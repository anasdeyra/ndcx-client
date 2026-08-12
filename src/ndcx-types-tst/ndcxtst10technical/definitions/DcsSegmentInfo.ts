import { Booking } from "./Booking";
import { PaxType } from "./PaxType";
import { GroupUsage } from "./GroupUsage";

/** dcsSegmentInfo */
export interface DcsSegmentInfo {
    /** booking */
    booking?: Booking;
    /** paxType */
    paxType?: PaxType;
    /** typeOfCOP */
    typeOfCOP?: GroupUsage;
}
