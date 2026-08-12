import { Participant3 } from "./Participant3";
import { Recipient3 } from "./Recipient3";
import { Sender3 } from "./Sender3";

/**
 * Party
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Party3 {
    /** Participant[] */
    Participant?: Array<Participant3>;
    /** Recipient */
    Recipient?: Recipient3;
    /** Sender */
    Sender?: Sender3;
}
