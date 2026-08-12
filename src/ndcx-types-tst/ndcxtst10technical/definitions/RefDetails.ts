
/**
 * refDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRQ_15_1_1A`
 */
export interface RefDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    refQualifier?: string;
    /** NumericInteger_Length1To5|xs:integer|pattern */
    refNumber?: string;
}
