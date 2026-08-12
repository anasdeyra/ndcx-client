import { SeatMetadatas3 } from "./SeatMetadatas3";
import { SeatMapMetadatas3 } from "./SeatMapMetadatas3";

/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Seat6 {
    /** SeatMetadatas */
    SeatMetadatas?: SeatMetadatas3;
    /** SeatMapMetadatas */
    SeatMapMetadatas?: SeatMapMetadatas3;
}
