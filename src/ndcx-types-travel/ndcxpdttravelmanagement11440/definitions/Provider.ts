import { Type1 } from "./Type1";
import { Fulfillments } from "./Fulfillments";

/**
 * Provider
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Provider {
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    PartnerID?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** Type */
    Type?: Type1;
    /** Fulfillments */
    Fulfillments?: Fulfillments;
}
