import { RuleValid } from "./RuleValid";
import { Rule2 } from "./Rule2";

/**
 * Rules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Rules {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleSetID?: string;
    /** RuleValid */
    RuleValid?: RuleValid;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** Rule[] */
    Rule?: Array<Rule2>;
}
