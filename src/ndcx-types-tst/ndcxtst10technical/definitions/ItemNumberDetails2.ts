
/**
 * itemNumberDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ItemNumberDetails2 {
    /** NumericInteger_Length1To6|xs:integer|pattern */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
}
