import { MonetaryDetails13 } from "./MonetaryDetails13";

/**
 * reissueInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ReissueInfo {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails13;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails13>;
}
