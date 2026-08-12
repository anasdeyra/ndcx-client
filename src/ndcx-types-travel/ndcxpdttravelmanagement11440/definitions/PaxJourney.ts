import { DistanceMeasure } from "./DistanceMeasure";
import { PaxSegment } from "./PaxSegment";

/**
 * PaxJourney
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaxJourney {
    /** ID_Type|xsd:token */
    PaxJourneyID?: string;
    /** DistanceMeasure */
    DistanceMeasure?: DistanceMeasure;
    /** DurationType|xs:duration */
    Duration?: string;
    /** PaxSegment[] */
    PaxSegment?: Array<PaxSegment>;
}
