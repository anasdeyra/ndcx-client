import { FirstStatusDetails } from "./FirstStatusDetails";

/**
 * statusInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface StatusInformation5 {
    /** firstStatusDetails */
    firstStatusDetails?: FirstStatusDetails;
    /** otherStatusDetails[] */
    otherStatusDetails?: Array<FirstStatusDetails>;
}
