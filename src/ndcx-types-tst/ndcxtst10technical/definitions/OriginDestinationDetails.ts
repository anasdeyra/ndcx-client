import { OriginDestination } from "./OriginDestination";
import { ItineraryInfo } from "./ItineraryInfo";

/** originDestinationDetails */
export interface OriginDestinationDetails {
    /** originDestination */
    originDestination?: OriginDestination;
    /** itineraryInfo[] */
    itineraryInfo?: Array<ItineraryInfo>;
}
