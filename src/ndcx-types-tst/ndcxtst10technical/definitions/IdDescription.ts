
/**
 * iDDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface IdDescription {
    /** NumericInteger_Length1To11|xs:integer|pattern */
    iDSequenceNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    iDQualifier?: string;
}
