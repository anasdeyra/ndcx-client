import { Value3 } from "./Value3";
import { EffectivePeriod2 } from "./EffectivePeriod2";

/**
 * Rule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Rule4 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Value */
    Value?: Value3;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** EffectivePeriod */
    EffectivePeriod?: EffectivePeriod2;
}
