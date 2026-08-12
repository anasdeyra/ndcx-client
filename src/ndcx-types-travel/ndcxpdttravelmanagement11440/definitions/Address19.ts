import { PaymentAddress6 } from "./PaymentAddress6";
import { SimpleAddress6 } from "./SimpleAddress6";
import { StructuredAddress6 } from "./StructuredAddress6";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Address19 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress6;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress6;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress6;
}
