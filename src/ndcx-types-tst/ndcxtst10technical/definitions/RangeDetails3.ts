
/**
 * rangeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RangeDetails3 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    dataType?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    minOccupancy?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    maxOccupancy?: string;
}
