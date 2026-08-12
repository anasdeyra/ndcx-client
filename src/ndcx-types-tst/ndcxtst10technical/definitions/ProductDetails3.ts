
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProductDetails3 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    equipment?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    numOfStops?: string;
    /** Duration99_HHMM|xs:string|pattern */
    duration?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    weekDay?: string;
}
