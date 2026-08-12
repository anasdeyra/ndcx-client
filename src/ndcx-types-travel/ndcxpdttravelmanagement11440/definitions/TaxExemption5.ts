import { OrderAssociations1 } from "./OrderAssociations1";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TaxExemption5 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Associations */
    Associations?: OrderAssociations1;
}
