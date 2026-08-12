import { Amount4 } from "./Amount4";
import { OrderAssociations1 } from "./OrderAssociations1";

/**
 * PriceVariance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PriceVariance1 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Amount */
    Amount?: Amount4;
    /** Associations */
    Associations?: OrderAssociations1;
}
