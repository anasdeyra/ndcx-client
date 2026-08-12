import { MonetaryDetails10 } from "./MonetaryDetails10";

/**
 * monetaryInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryInfo1 {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails10;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails10>;
}
