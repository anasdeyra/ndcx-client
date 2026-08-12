import { PaxSegment5 } from "./PaxSegment5";
import { SettlementInfo2 } from "./SettlementInfo2";

/**
 * PaxJourney
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaxJourney5 {
    /** ID_Type|xs:token */
    PaxJourneyID?: string;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** DurationType|xs:duration */
    Duration?: string;
    /** PaxSegment[] */
    PaxSegment?: Array<PaxSegment5>;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo2;
}
