
/**
 * lastItemsDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface LastItemsDetails {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    refOfLeg?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    firstItemIdentifier?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    lastItemIdentifier?: string;
}
