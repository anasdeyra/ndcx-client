import { MonetaryDetails13 } from "./MonetaryDetails13";

/**
 * baseFareInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface BaseFareInfo {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails13;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails13>;
}
