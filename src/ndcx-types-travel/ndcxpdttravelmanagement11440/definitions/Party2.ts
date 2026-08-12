import { Participant2 } from "./Participant2";
import { Recipient2 } from "./Recipient2";
import { Sender2 } from "./Sender2";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Party2 {
    /** Participant[] */
    Participant?: Array<Participant2>;
    /** Recipient */
    Recipient?: Recipient2;
    /** Sender */
    Sender?: Sender2;
}
