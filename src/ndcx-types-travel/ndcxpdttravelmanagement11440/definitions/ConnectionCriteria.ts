import { StationCriteria } from "./StationCriteria";

/**
 * ConnectionCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ConnectionCriteria {
    /** ID_Type|xsd:token */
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
    StationCriteria?: Array<StationCriteria>;
}
