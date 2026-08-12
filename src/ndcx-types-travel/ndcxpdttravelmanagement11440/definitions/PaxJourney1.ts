import { PaxSegment1 } from "./PaxSegment1";

/**
 * PaxJourney
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PaxJourney1 {
    /** ID_Type|xs:token */
    PaxJourneyID?: string;
    /** DurationType|xs:duration */
    Duration?: string;
    /** PaxSegment[] */
    PaxSegment?: Array<PaxSegment1>;
}
