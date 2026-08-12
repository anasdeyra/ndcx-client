import { SettlementInfo3 } from "./SettlementInfo3";

/**
 * PaxJourney
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PaxJourney6 {
    /** ID_Type|xs:token */
    PaxJourneyID?: string;
    /** xs:decimal */
    DistanceMeasure?: number;
    /** DurationType|xs:duration */
    Duration?: string;
    /** ID_Type|xs:token */
    PaxSegmentRefID?: Array<string>;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo3;
}
