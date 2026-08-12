import { ExcessBaggageDetails } from "./ExcessBaggageDetails";
import { BaggageDetails1 } from "./BaggageDetails1";

/**
 * baggageInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BaggageInformation {
    /** excessBaggageDetails */
    excessBaggageDetails?: ExcessBaggageDetails;
    /** baggageDetails */
    baggageDetails?: BaggageDetails1;
}
