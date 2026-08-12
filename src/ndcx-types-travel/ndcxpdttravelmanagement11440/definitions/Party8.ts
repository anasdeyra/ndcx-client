import { Participant8 } from "./Participant8";
import { Recipient8 } from "./Recipient8";
import { Sender8 } from "./Sender8";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Party8 {
    /** Participant */
    Participant?: Participant8;
    /** Recipient */
    Recipient?: Recipient8;
    /** Sender */
    Sender?: Sender8;
}
