import { MonetaryDetails7 } from "./MonetaryDetails7";

/**
 * monetaryInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryInformation1 {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails7;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails7>;
}
