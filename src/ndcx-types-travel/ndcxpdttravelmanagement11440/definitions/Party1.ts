import { Participant1 } from "./Participant1";
import { Recipient1 } from "./Recipient1";
import { Sender1 } from "./Sender1";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Party1 {
    /** Participant[] */
    Participant?: Array<Participant1>;
    /** Recipient */
    Recipient?: Recipient1;
    /** Sender */
    Sender?: Sender1;
}
