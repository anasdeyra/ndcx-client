import { MonetaryDetails5 } from "./MonetaryDetails5";

/**
 * yieldInformations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface YieldInformations {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails5;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails5>;
}
