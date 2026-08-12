import { PaymentAddress } from "./PaymentAddress";
import { SimpleAddress } from "./SimpleAddress";
import { StructuredAddress } from "./StructuredAddress";

/**
 * Address
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Address2 {
    /** PaymentAddress */
    PaymentAddress?: PaymentAddress;
    /** SimpleAddress */
    SimpleAddress?: SimpleAddress;
    /** StructuredAddress */
    StructuredAddress?: StructuredAddress;
}
