import { Rule9 } from "./Rule9";

/**
 * Combination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Combination3 {
    /** Rule */
    Rule?: Rule9;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    ServiceID?: string;
    /** xs:token */
    ServiceReference?: string;
}
