import { MonetaryDetails11 } from "./MonetaryDetails11";

/**
 * monetaryInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryInformation2 {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails11;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails11>;
}
