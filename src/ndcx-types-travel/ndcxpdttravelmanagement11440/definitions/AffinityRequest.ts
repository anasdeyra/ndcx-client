import { AffinityOriginDest } from "./AffinityOriginDest";
import { JourneyDistanceCriteria } from "./JourneyDistanceCriteria";
import { KeywordPreference } from "./KeywordPreference";
import { JourneyDurationCriteria } from "./JourneyDurationCriteria";
import { ShoppingResponse1 } from "./ShoppingResponse1";

/**
 * AffinityRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface AffinityRequest {
    /** xs:decimal */
    BudgetAmount?: number;
    /** AffinityOriginDest[] */
    AffinityOriginDest?: Array<AffinityOriginDest>;
    /** JourneyDistanceCriteria */
    JourneyDistanceCriteria?: JourneyDistanceCriteria;
    /** KeywordPreference[] */
    KeywordPreference?: Array<KeywordPreference>;
    /** JourneyDurationCriteria */
    JourneyDurationCriteria?: JourneyDurationCriteria;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse1;
}
