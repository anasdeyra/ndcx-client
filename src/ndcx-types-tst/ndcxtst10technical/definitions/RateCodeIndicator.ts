import { RuleDetails } from "./RuleDetails";
import { RuleStatusDetails } from "./RuleStatusDetails";

/**
 * rateCodeIndicator
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RateCodeIndicator {
    /** ruleDetails */
    ruleDetails?: RuleDetails;
    /** ruleStatusDetails */
    ruleStatusDetails?: RuleStatusDetails;
}
