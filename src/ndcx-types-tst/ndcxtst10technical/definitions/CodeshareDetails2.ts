
/**
 * codeshareDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CodeshareDetails2 {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    codeShareType?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    airlineDesignator?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    flightNumber?: string;
}
