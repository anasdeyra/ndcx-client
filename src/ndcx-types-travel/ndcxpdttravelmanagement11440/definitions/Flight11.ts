import { FlightMetadatas3 } from "./FlightMetadatas3";
import { ItineraryMetadata3 } from "./ItineraryMetadata3";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Flight11 {
    /** FlightMetadatas */
    FlightMetadatas?: FlightMetadatas3;
    /** ItineraryMetadata */
    ItineraryMetadata?: ItineraryMetadata3;
}
