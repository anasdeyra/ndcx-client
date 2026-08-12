import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Atpco3 } from "./Atpco3";
import { Incentives3 } from "./Incentives3";
import { Matches3 } from "./Matches3";
import { Terms3 } from "./Terms3";
import { TimeLimits5 } from "./TimeLimits5";
import { Rule8 } from "./Rule8";
import { Status11 } from "./Status11";

/**
 * OfferMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface OfferMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** ATPCO */
    ATPCO?: Atpco3;
    /** Incentives */
    Incentives?: Incentives3;
    /** Matches */
    Matches?: Matches3;
    /** Terms */
    Terms?: Terms3;
    /** TimeLimits */
    TimeLimits?: TimeLimits5;
    /** Rule */
    Rule?: Rule8;
    /** Status */
    Status?: Status11;
}
