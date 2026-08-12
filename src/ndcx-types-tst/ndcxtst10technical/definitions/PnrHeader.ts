import { ReservationInfo2 } from "./ReservationInfo2";
import { ReferenceForRecordLocator } from "./ReferenceForRecordLocator";

/** pnrHeader */
export interface PnrHeader {
    /** reservationInfo */
    reservationInfo?: ReservationInfo2;
    /** referenceForRecordLocator */
    referenceForRecordLocator?: ReferenceForRecordLocator;
}
