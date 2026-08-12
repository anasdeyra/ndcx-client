import { FlightSegmentReference2 } from "./FlightSegmentReference2";
import { OriginDestinationReferences2 } from "./OriginDestinationReferences2";
import { FlightReferences } from "./FlightReferences";

/** ApplicableFlight */
export interface ApplicableFlight {
    /** xs:boolean */
    AllSegmentInd?: boolean;
    /** FlightSegmentReference[] */
    FlightSegmentReference?: Array<FlightSegmentReference2>;
    /** xs:boolean */
    AllOriginDestinationInd?: boolean;
    /** OriginDestinationReferences[] */
    OriginDestinationReferences?: Array<OriginDestinationReferences2>;
    /** xs:boolean */
    AllFlightInd?: boolean;
    /** FlightReferences[] */
    FlightReferences?: Array<FlightReferences>;
}
