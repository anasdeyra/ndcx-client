import { Type25 } from "./Type25";
import { Fulfillments4 } from "./Fulfillments4";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Provider4 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type25;
    /** Fulfillments */
    Fulfillments?: Fulfillments4;
}
