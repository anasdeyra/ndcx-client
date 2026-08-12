import { Participant5 } from "./Participant5";
import { Recipient5 } from "./Recipient5";
import { Sender5 } from "./Sender5";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Party5 {
    /** Participant[] */
    Participant?: Array<Participant5>;
    /** Recipient */
    Recipient?: Recipient5;
    /** Sender */
    Sender?: Sender5;
}
