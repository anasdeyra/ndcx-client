import { PaxDetails } from "./PaxDetails";
import { OtherPaxDetails1 } from "./OtherPaxDetails1";

/**
 * coveredPassenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CoveredPassenger {
    /** paxDetails */
    paxDetails?: PaxDetails;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails1;
}
