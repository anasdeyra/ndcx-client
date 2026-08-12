import { Formatting } from "./Formatting";
import { Delivery } from "./Delivery";

/**
 * Invoice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Invoice {
    /** Formatting */
    Formatting?: Formatting;
    /** Delivery */
    Delivery?: Delivery;
}
