import { MonetaryDetails6 } from "./MonetaryDetails6";

/**
 * extraPremium
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ExtraPremium {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails6;
    /** otherMonetaryDetails */
    otherMonetaryDetails?: MonetaryDetails6;
}
