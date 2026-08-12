import { SeatMetadatas4 } from "./SeatMetadatas4";
import { SeatMapMetadatas4 } from "./SeatMapMetadatas4";

/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Seat7 {
    /** SeatMetadatas */
    SeatMetadatas?: SeatMetadatas4;
    /** SeatMapMetadatas */
    SeatMapMetadatas?: SeatMapMetadatas4;
}
