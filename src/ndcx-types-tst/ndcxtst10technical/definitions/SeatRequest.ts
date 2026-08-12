import { Seat } from "./Seat";
import { Special } from "./Special";

/**
 * seatRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface SeatRequest {
    /** seat */
    seat?: Seat;
    /** special[] */
    special?: Array<Special>;
}
