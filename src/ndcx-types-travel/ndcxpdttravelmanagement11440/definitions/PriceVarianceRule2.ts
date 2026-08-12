import { AcceptableVariance1 } from "./AcceptableVariance1";
import { RuleValid3 } from "./RuleValid3";
import { Currencies2 } from "./Currencies2";
import { OrderAssociations1 } from "./OrderAssociations1";
import { Remarks3 } from "./Remarks3";

/**
 * PriceVarianceRule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PriceVarianceRule2 {
    /** xs:long */
    SequenceNbr?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** AcceptableVariance */
    AcceptableVariance?: AcceptableVariance1;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** RuleValid */
    RuleValid?: RuleValid3;
    /** Currencies */
    Currencies?: Currencies2;
    /** Associations */
    Associations?: OrderAssociations1;
    /** Remarks */
    Remarks?: Remarks3;
}
