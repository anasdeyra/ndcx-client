
/**
 * quantityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface QuantityDetails {
    /** NumericInteger_Length1To15|xs:integer|pattern */
    numberOfUnit?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitQualifier?: string;
}
