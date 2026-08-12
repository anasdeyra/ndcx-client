import { FlightMetadatas2 } from "./FlightMetadatas2";
import { ItineraryMetadata2 } from "./ItineraryMetadata2";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Flight9 {
    /** FlightMetadatas */
    FlightMetadatas?: FlightMetadatas2;
    /** ItineraryMetadata */
    ItineraryMetadata?: ItineraryMetadata2;
}
