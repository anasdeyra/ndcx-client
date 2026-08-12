import { Reference5 } from "./Reference5";

/**
 * elementManagementPassenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ElementManagementPassenger1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** reference */
    reference?: Reference5;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    segmentName?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    lineNumber?: string;
}
