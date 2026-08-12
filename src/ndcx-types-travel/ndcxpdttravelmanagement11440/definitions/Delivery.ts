import { Destination } from "./Destination";

/**
 * Delivery
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Delivery {
    /** StringLength1to16 */
    Channel?: string;
    /** Destination */
    Destination?: Destination;
}
