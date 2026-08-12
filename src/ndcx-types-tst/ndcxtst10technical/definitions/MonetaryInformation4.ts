import { MonetaryDetails15 } from "./MonetaryDetails15";

/**
 * monetaryInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface MonetaryInformation4 {
    /** monetaryDetails */
    monetaryDetails?: MonetaryDetails15;
    /** otherMonetaryDetails[] */
    otherMonetaryDetails?: Array<MonetaryDetails15>;
}
