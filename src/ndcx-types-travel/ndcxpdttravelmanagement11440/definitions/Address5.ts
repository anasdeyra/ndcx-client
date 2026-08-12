import { StructuredAddress1 } from "./StructuredAddress1";
import { SimpleAddress1 } from "./SimpleAddress1";
import { PaymentAddress1 } from "./PaymentAddress1";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Address5 {
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress1;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress1;
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress1;
}
