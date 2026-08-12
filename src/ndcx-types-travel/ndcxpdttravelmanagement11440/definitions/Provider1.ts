import { Type10 } from "./Type10";
import { Fulfillments1 } from "./Fulfillments1";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Provider1 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type10;
    /** Fulfillments */
    Fulfillments?: Fulfillments1;
}
