import { SeatMetadatas } from "./SeatMetadatas";
import { SeatMapMetadatas } from "./SeatMapMetadatas";

/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Seat {
    /** SeatMetadatas */
    SeatMetadatas?: SeatMetadatas;
    /** SeatMapMetadatas */
    SeatMapMetadatas?: SeatMapMetadatas;
}
