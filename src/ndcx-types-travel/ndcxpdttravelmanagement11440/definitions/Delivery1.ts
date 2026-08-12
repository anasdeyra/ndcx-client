import { Destination1 } from "./Destination1";

/**
 * Delivery
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Delivery1 {
    /** StringLength1to16 */
    Channel?: string;
    /** Destination */
    Destination?: Destination1;
}
