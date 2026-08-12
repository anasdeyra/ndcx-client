import { Rule } from "./Rule";

/**
 * Combination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Combination {
    /** Rule */
    Rule?: Rule;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    ServiceID?: string;
    /** xsd:token */
    ServiceReference?: string;
}
