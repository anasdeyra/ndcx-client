import { PaymentAddress5 } from "./PaymentAddress5";
import { SimpleAddress5 } from "./SimpleAddress5";
import { StructuredAddress5 } from "./StructuredAddress5";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Address16 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress5;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress5;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress5;
}
