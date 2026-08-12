import { FlightMetadatas } from "./FlightMetadatas";
import { ItineraryMetadata } from "./ItineraryMetadata";

/**
 * Flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Flight {
    /** FlightMetadatas */
    FlightMetadatas?: FlightMetadatas;
    /** ItineraryMetadata */
    ItineraryMetadata?: ItineraryMetadata;
}
