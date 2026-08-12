import { SeatMetadatas2 } from "./SeatMetadatas2";
import { SeatMapMetadatas2 } from "./SeatMapMetadatas2";

/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Seat4 {
    /** SeatMetadatas */
    SeatMetadatas?: SeatMetadatas2;
    /** SeatMapMetadatas */
    SeatMapMetadatas?: SeatMapMetadatas2;
}
