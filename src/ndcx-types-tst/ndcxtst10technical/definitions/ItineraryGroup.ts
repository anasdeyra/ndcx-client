import { ItineraryId } from "./ItineraryId";
import { Itinerary1 } from "./Itinerary1";
import { TravelSolution } from "./TravelSolution";

/** itineraryGroup */
export interface ItineraryGroup {
    /** itineraryId */
    itineraryId?: ItineraryId;
    /** itinerary[] */
    itinerary?: Array<Itinerary1>;
    /** travelSolution[] */
    travelSolution?: Array<TravelSolution>;
}
