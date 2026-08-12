import { Type18 } from "./Type18";
import { Fulfillments2 } from "./Fulfillments2";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Provider2 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type18;
    /** Fulfillments */
    Fulfillments?: Fulfillments2;
}
