import { Value1 } from "./Value1";
import { EffectivePeriod1 } from "./EffectivePeriod1";

/**
 * Rule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Rule2 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Value */
    Value?: Value1;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** EffectivePeriod */
    EffectivePeriod?: EffectivePeriod1;
}
