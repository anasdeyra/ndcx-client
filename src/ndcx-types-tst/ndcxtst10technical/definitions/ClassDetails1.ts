
/**
 * classDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ClassDetails1 {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    bookingClass?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    numberOfSeats?: string;
}
