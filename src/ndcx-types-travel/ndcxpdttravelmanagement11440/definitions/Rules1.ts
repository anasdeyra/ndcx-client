import { RuleValid2 } from "./RuleValid2";
import { Rule4 } from "./Rule4";

/**
 * Rules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Rules1 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleSetID?: string;
    /** RuleValid */
    RuleValid?: RuleValid2;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** Rule[] */
    Rule?: Array<Rule4>;
}
