import { StatusDetails6 } from "./StatusDetails6";

/**
 * paxStatus
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaxStatus {
    /** statusDetails[] */
    statusDetails?: Array<StatusDetails6>;
}
