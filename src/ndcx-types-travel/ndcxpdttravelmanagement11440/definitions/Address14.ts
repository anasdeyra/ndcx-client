import { PaymentAddress4 } from "./PaymentAddress4";
import { SimpleAddress4 } from "./SimpleAddress4";
import { StructuredAddress4 } from "./StructuredAddress4";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Address14 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress4;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress4;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress4;
}
