import { Rule3 } from "./Rule3";

/**
 * Combination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Combination1 {
    /** Rule */
    Rule?: Rule3;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    ServiceID?: string;
    /** xs:token */
    ServiceReference?: string;
}
