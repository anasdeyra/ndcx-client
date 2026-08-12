import { ElementManagementPassenger } from "./ElementManagementPassenger";
import { AirAuxItinerary } from "./AirAuxItinerary";
import { ReferenceForSegment } from "./ReferenceForSegment";

/** itineraryInfo */
export interface ItineraryInfo {
    /** elementManagementItinerary */
    elementManagementItinerary?: ElementManagementPassenger;
    /** airAuxItinerary */
    airAuxItinerary?: AirAuxItinerary;
    /** referenceForSegment */
    referenceForSegment?: ReferenceForSegment;
}
