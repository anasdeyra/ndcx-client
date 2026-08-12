import { Amount1 } from "./Amount1";
import { OrderAssociations } from "./OrderAssociations";

/**
 * PriceVariance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PriceVariance {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Amount */
    Amount?: Amount1;
    /** Associations */
    Associations?: OrderAssociations;
}
