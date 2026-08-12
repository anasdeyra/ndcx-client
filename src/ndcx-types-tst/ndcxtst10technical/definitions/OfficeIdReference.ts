
/**
 * officeIdReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface OfficeIdReference {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceType?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    refNumber?: string;
}
