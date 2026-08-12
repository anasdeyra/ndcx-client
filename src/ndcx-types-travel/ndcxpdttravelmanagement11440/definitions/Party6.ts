import { Participant6 } from "./Participant6";
import { Recipient6 } from "./Recipient6";
import { Sender6 } from "./Sender6";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Party6 {
    /** Participant */
    Participant?: Participant6;
    /** Recipient */
    Recipient?: Recipient6;
    /** Sender */
    Sender?: Sender6;
}
