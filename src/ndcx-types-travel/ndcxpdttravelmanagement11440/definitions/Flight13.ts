import { FlightMetadatas4 } from "./FlightMetadatas4";
import { ItineraryMetadata4 } from "./ItineraryMetadata4";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Flight13 {
    /** FlightMetadatas */
    FlightMetadatas?: FlightMetadatas4;
    /** ItineraryMetadata */
    ItineraryMetadata?: ItineraryMetadata4;
}
