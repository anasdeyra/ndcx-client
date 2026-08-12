import { PaxSegment3 } from "./PaxSegment3";
import { DistanceMeasure1 } from "./DistanceMeasure1";

/**
 * PaxJourney
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaxJourney3 {
    /** ID_Type|xs:token */
    PaxJourneyID?: string;
    /** PaxSegment[] */
    PaxSegment?: Array<PaxSegment3>;
    /** DistanceMeasure */
    DistanceMeasure?: DistanceMeasure1;
    /** DurationType|xs:duration */
    Duration?: string;
}
