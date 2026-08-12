import { Formatting1 } from "./Formatting1";
import { Delivery1 } from "./Delivery1";

/**
 * Invoice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Invoice1 {
    /** Formatting */
    Formatting?: Formatting1;
    /** Delivery */
    Delivery?: Delivery1;
}
