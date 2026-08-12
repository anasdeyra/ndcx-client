import { PaymentAddress3 } from "./PaymentAddress3";
import { SimpleAddress3 } from "./SimpleAddress3";
import { StructuredAddress3 } from "./StructuredAddress3";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Address10 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress3;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress3;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress3;
}
