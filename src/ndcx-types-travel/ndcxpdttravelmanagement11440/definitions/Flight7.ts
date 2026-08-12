import { FlightMetadatas1 } from "./FlightMetadatas1";
import { ItineraryMetadata1 } from "./ItineraryMetadata1";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Flight7 {
    /** FlightMetadatas */
    FlightMetadatas?: FlightMetadatas1;
    /** ItineraryMetadata */
    ItineraryMetadata?: ItineraryMetadata1;
}
