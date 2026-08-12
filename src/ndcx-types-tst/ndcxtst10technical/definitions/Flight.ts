
/**
 * flight
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Flight {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    cabin?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    subclass?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    flightType?: string;
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    overbooking?: string;
}
