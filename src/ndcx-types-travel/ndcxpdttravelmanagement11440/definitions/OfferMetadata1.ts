import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Atpco1 } from "./Atpco1";
import { Incentives1 } from "./Incentives1";
import { Matches1 } from "./Matches1";
import { Terms1 } from "./Terms1";
import { TimeLimits3 } from "./TimeLimits3";
import { Rule5 } from "./Rule5";
import { Status7 } from "./Status7";

/**
 * OfferMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface OfferMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** ATPCO */
    ATPCO?: Atpco1;
    /** Incentives */
    Incentives?: Incentives1;
    /** Matches */
    Matches?: Matches1;
    /** Terms */
    Terms?: Terms1;
    /** TimeLimits */
    TimeLimits?: TimeLimits3;
    /** Rule */
    Rule?: Rule5;
    /** Status */
    Status?: Status7;
}
