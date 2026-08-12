import { Reference3 } from "./Reference3";

/**
 * elementManagementPassenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface ElementManagementPassenger {
    /** reference */
    reference?: Reference3;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    segmentName?: string;
}
