import { Reference5 } from "./Reference5";

/**
 * elementManagementStructData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ElementManagementStructData {
    /** elementReference */
    elementReference?: Reference5;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    segmentName?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    lineNumber?: string;
}
