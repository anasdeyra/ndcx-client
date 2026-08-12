
/**
 * codeshareDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CodeShareDetails1 {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    transportStageQualifier?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    airlineDesignator?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    flightNumber?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    operationalSuffix?: string;
}
