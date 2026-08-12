import { Type20 } from "./Type20";
import { Fulfillments3 } from "./Fulfillments3";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Provider3 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type20;
    /** Fulfillments */
    Fulfillments?: Fulfillments3;
}
