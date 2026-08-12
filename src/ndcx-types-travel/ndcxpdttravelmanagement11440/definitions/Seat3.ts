import { SeatMetadatas1 } from "./SeatMetadatas1";
import { SeatMapMetadatas1 } from "./SeatMapMetadatas1";

/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Seat3 {
    /** SeatMetadatas */
    SeatMetadatas?: SeatMetadatas1;
    /** SeatMapMetadatas */
    SeatMapMetadatas?: SeatMapMetadatas1;
}
