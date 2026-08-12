import { ReservationInfo3 } from "./ReservationInfo3";
import { PnrActions1 } from "./PnrActions1";
import { CancelElements } from "./CancelElements";

/** PNR_Cancel */
export interface PnrCancel {
    /** reservationInfo */
    reservationInfo?: ReservationInfo3;
    /** pnrActions */
    pnrActions?: PnrActions1;
    /** cancelElements[] */
    cancelElements?: Array<CancelElements>;
}
