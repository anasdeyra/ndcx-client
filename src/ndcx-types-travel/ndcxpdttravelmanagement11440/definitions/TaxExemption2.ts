import { OrderAssociations } from "./OrderAssociations";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface TaxExemption2 {
    /** ProperNameSimpleType|xs:string|maxLength */
    RuleID?: string;
    /** Associations */
    Associations?: OrderAssociations;
}
