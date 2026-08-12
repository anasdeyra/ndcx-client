import { FirstLocationDetails1 } from "./FirstLocationDetails1";
import { SecondLocationDetails } from "./SecondLocationDetails";

/**
 * sailingPortsInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SailingPortsInformation {
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails1;
    /** secondLocationDetails */
    secondLocationDetails?: SecondLocationDetails;
}
