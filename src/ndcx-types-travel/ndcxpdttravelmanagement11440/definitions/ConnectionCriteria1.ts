import { StationCriteria1 } from "./StationCriteria1";

/**
 * ConnectionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ConnectionCriteria1 {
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
    StationCriteria?: Array<StationCriteria1>;
}
