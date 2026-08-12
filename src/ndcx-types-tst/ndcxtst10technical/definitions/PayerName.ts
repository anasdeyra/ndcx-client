import { PaxDetails4 } from "./PaxDetails4";
import { OtherPaxDetails4 } from "./OtherPaxDetails4";

/**
 * payerName
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PayerName {
    /** paxDetails */
    paxDetails?: PaxDetails4;
    /** otherPaxDetails */
    otherPaxDetails?: OtherPaxDetails4;
}
