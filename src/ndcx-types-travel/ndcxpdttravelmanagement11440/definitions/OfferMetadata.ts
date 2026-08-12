import { AugmentationPoint } from "./AugmentationPoint";
import { Atpco } from "./Atpco";
import { Incentives } from "./Incentives";
import { Matches } from "./Matches";
import { Terms } from "./Terms";
import { TimeLimits } from "./TimeLimits";
import { Rule1 } from "./Rule1";
import { Status } from "./Status";

/**
 * OfferMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OfferMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ATPCO */
    ATPCO?: Atpco;
    /** Incentives */
    Incentives?: Incentives;
    /** Matches */
    Matches?: Matches;
    /** Terms */
    Terms?: Terms;
    /** TimeLimits */
    TimeLimits?: TimeLimits;
    /** Rule */
    Rule?: Rule1;
    /** Status */
    Status?: Status;
}
