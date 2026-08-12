import { PaxDetails3 } from "./PaxDetails3";
import { OtherPaxDetails3 } from "./OtherPaxDetails3";

/**
 * passengerInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PassengerInfo1 {
    /** paxDetails */
    paxDetails?: PaxDetails3;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails3;
}
