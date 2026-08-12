import { IdDescription } from "./IdDescription";

/**
 * tstReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRQ_15_1_1A`
 */
export interface TstReference {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceType?: string;
    /** NumericInteger_Length1To5|xs:integer|pattern */
    uniqueReference?: string;
    /** iDDescription */
    iDDescription?: IdDescription;
}
