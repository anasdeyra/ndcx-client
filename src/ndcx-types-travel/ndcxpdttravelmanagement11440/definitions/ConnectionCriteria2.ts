import { StationCriteria2 } from "./StationCriteria2";

/**
 * ConnectionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ConnectionCriteria2 {
    /** ID_Type|xs:token */
    ConnectionCriteriaID?: string;
    /** QtyType|xs:decimal */
    MaximumConnectionQty?: number;
    /** DurationType|xs:duration */
    MaximumConnectionDuration?: string;
    /** DurationType|xs:duration */
    MinimumConnectionDuration?: string;
    /** IndType|xs:boolean */
    ConnectionPricingInd?: boolean;
    /** IndType|xs:boolean */
    InterlineInd?: boolean;
    /** StationCriteria[] */
    StationCriteria?: Array<StationCriteria2>;
}
