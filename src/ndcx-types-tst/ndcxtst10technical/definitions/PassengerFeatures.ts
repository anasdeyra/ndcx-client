import { PaxDetails1 } from "./PaxDetails1";
import { OtherPaxDetails } from "./OtherPaxDetails";

/**
 * passengerFeatures
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PassengerFeatures {
    /** paxDetails */
    paxDetails?: PaxDetails1;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails;
}
