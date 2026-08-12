import { Participant7 } from "./Participant7";
import { Recipient7 } from "./Recipient7";
import { Sender7 } from "./Sender7";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Party7 {
    /** Participant[] */
    Participant?: Array<Participant7>;
    /** Recipient */
    Recipient?: Recipient7;
    /** Sender */
    Sender?: Sender7;
}
