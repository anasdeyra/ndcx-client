import { RequestedSegmentRef1 } from "./RequestedSegmentRef1";
import { ReferenceCarbonEmission } from "./ReferenceCarbonEmission";
import { GroupOfFlights2 } from "./GroupOfFlights2";
import { NbOfUnits1 } from "./NbOfUnits1";

/** flightIndex */
export interface FlightIndex {
    /** requestedSegmentRef */
    requestedSegmentRef?: RequestedSegmentRef1;
    /** referenceCarbonEmission */
    referenceCarbonEmission?: ReferenceCarbonEmission;
    /** groupOfFlights[] */
    groupOfFlights?: Array<GroupOfFlights2>;
    /** nbOfUnits */
    nbOfUnits?: NbOfUnits1;
}
