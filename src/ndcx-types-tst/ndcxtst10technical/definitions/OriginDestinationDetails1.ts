import { OriginDestination1 } from "./OriginDestination1";
import { ItineraryInfo1 } from "./ItineraryInfo1";

/** originDestinationDetails */
export interface OriginDestinationDetails1 {
    /** originDestination */
    originDestination?: OriginDestination1;
    /** itineraryInfo[] */
    itineraryInfo?: Array<ItineraryInfo1>;
}
