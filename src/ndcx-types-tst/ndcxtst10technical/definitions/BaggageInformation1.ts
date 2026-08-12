import { ExcessBaggageDetails1 } from "./ExcessBaggageDetails1";
import { BaggageDetails2 } from "./BaggageDetails2";

/**
 * baggageInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface BaggageInformation1 {
    /** excessBaggageDetails */
    excessBaggageDetails?: ExcessBaggageDetails1;
    /** baggageDetails */
    baggageDetails?: BaggageDetails2;
}
