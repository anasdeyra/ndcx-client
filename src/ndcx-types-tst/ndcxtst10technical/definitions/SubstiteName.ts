import { PaxDetails } from "./PaxDetails";
import { OtherPaxDetails } from "./OtherPaxDetails";

/**
 * substiteName
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SubstiteName {
    /** paxDetails */
    paxDetails?: PaxDetails;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails;
}
