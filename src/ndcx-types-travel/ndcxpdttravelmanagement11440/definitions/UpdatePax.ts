import { Current } from "./Current";

/**
 * UpdatePax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface UpdatePax {
    /** Current */
    Current?: Current;
    /** New */
    New?: Current;
}
