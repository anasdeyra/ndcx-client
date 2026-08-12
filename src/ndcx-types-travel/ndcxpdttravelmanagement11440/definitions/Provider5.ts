import { Type27 } from "./Type27";
import { Fulfillments5 } from "./Fulfillments5";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Provider5 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type27;
    /** Fulfillments */
    Fulfillments?: Fulfillments5;
}
