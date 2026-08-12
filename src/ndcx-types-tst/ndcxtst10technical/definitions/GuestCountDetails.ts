
/**
 * guestCountDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface GuestCountDetails {
    /** NumericInteger_Length1To1|xs:integer|pattern */
    numberOfUnit?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    unitQualifier?: string;
}
