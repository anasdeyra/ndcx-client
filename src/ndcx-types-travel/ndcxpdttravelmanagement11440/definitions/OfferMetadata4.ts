import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Atpco4 } from "./Atpco4";
import { Incentives4 } from "./Incentives4";
import { Matches4 } from "./Matches4";
import { Terms4 } from "./Terms4";
import { TimeLimits6 } from "./TimeLimits6";
import { Rule10 } from "./Rule10";
import { Status13 } from "./Status13";

/**
 * OfferMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface OfferMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** ATPCO */
    ATPCO?: Atpco4;
    /** Incentives */
    Incentives?: Incentives4;
    /** Matches */
    Matches?: Matches4;
    /** Terms */
    Terms?: Terms4;
    /** TimeLimits */
    TimeLimits?: TimeLimits6;
    /** Rule */
    Rule?: Rule10;
    /** Status */
    Status?: Status13;
}
