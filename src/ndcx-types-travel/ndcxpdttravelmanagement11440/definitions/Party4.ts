import { Participant4 } from "./Participant4";
import { Recipient4 } from "./Recipient4";
import { Sender4 } from "./Sender4";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Party4 {
    /** Participant[] */
    Participant?: Array<Participant4>;
    /** Recipient */
    Recipient?: Recipient4;
    /** Sender */
    Sender?: Sender4;
}
