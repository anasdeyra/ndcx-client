import { MonetaryDetails9 } from "./MonetaryDetails9";

/**
 * vatRateAndAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface VatRateAndAmount {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails9;
    /** otherMonetaryDetails */
    otherMonetaryDetails?: MonetaryDetails9;
}
