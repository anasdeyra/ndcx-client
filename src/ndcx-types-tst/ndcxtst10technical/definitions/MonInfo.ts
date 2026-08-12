import { MonetaryDetails4 } from "./MonetaryDetails4";

/**
 * monInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MonInfo {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails4;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails4>;
}
