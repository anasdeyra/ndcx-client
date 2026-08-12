import { IdDescription } from "./IdDescription";

/**
 * fareReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareReference {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceType?: string;
    /** NumericInteger_Length1To5|xs:integer|pattern */
    uniqueReference?: string;
    /** iDDescription */
    iDDescription?: IdDescription;
}
