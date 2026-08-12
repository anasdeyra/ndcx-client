import { RuleDetails1 } from "./RuleDetails1";
import { RuleText } from "./RuleText";

/**
 * otherRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OtherRules {
    /** ruleDetails[] */
    ruleDetails?: Array<RuleDetails1>;
    /** ruleText */
    ruleText?: RuleText;
}
