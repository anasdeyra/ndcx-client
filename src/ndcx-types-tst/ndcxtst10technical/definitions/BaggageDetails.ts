
/**
 * baggageDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface BaggageDetails {
    /** NumericInteger_Length1To15|xs:integer|pattern */
    freeAllowance?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    quantityCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitQualifier?: string;
}
