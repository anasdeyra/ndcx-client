import { Participant } from "./Participant";
import { Recipient } from "./Recipient";
import { Sender } from "./Sender";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Party {
    /** Participant */
    Participant?: Participant;
    /** Recipient */
    Recipient?: Recipient;
    /** Sender */
    Sender?: Sender;
}
