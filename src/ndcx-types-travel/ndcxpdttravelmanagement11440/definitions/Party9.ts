import { Participant9 } from "./Participant9";
import { Recipient9 } from "./Recipient9";
import { Sender9 } from "./Sender9";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Party9 {
    /** Participant */
    Participant?: Participant9;
    /** Recipient */
    Recipient?: Recipient9;
    /** Sender */
    Sender?: Sender9;
}
