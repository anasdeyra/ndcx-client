
/**
 * fareDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FareDetails1 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    qualifier?: string;
    /** NumericInteger_Length1To8|xs:integer|pattern */
    rate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    country?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    fareCategory?: string;
}
