import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Atpco2 } from "./Atpco2";
import { Incentives2 } from "./Incentives2";
import { Matches2 } from "./Matches2";
import { Terms2 } from "./Terms2";
import { TimeLimits4 } from "./TimeLimits4";
import { Rule7 } from "./Rule7";
import { Status9 } from "./Status9";

/**
 * OfferMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface OfferMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ATPCO */
    ATPCO?: Atpco2;
    /** Incentives */
    Incentives?: Incentives2;
    /** Matches */
    Matches?: Matches2;
    /** Terms */
    Terms?: Terms2;
    /** TimeLimits */
    TimeLimits?: TimeLimits4;
    /** Rule */
    Rule?: Rule7;
    /** Status */
    Status?: Status9;
}
