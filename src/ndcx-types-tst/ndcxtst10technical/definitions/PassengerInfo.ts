import { PaxDetails2 } from "./PaxDetails2";
import { OtherPaxDetails2 } from "./OtherPaxDetails2";

/**
 * passengerInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PassengerInfo {
    /** paxDetails */
    paxDetails?: PaxDetails2;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails2;
}
