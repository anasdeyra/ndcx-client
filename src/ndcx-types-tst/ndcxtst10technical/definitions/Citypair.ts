import { OriginDestinationMarker } from "./OriginDestinationMarker";
import { TravellerInformationSection } from "./TravellerInformationSection";

/** citypair */
export interface Citypair {
    /** originDestinationMarker */
    originDestinationMarker?: OriginDestinationMarker;
    /** travellerInformationSection[] */
    travellerInformationSection?: Array<TravellerInformationSection>;
}
