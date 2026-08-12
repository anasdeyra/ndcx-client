import { Rule6 } from "./Rule6";

/**
 * Combination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Combination2 {
    /** Rule */
    Rule?: Rule6;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    ServiceID?: string;
    /** xs:token */
    ServiceReference?: string;
}
