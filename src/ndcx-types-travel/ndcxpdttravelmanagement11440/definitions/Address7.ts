import { PaymentAddress2 } from "./PaymentAddress2";
import { SimpleAddress2 } from "./SimpleAddress2";
import { StructuredAddress2 } from "./StructuredAddress2";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Address7 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress2;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress2;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress2;
}
