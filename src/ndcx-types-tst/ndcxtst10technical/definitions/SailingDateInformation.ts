import { DateTime } from "./DateTime";

/**
 * sailingDateInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SailingDateInformation {
    /** beginDateTime */
    beginDateTime?: DateTime;
    /** endDateTime */
    endDateTime?: DateTime;
}
