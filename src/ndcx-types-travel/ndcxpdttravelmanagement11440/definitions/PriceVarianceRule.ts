import { AcceptableVariance } from "./AcceptableVariance";
import { RuleValid1 } from "./RuleValid1";
import { Currencies } from "./Currencies";
import { OrderAssociations } from "./OrderAssociations";
import { Remarks1 } from "./Remarks1";

/**
 * PriceVarianceRule
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PriceVarianceRule {
    /** xs:long */
    SequenceNbr?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** AcceptableVariance */
    AcceptableVariance?: AcceptableVariance;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Owner?: string;
    /** RuleValid */
    RuleValid?: RuleValid1;
    /** Currencies */
    Currencies?: Currencies;
    /** Associations */
    Associations?: OrderAssociations;
    /** Remarks */
    Remarks?: Remarks1;
}
