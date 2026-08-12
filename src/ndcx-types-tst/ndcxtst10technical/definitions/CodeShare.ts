
/**
 * codeShare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CodeShare {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    airline?: string;
    /** NumericInteger_Length0To4|xs:integer|pattern */
    flightNumber?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    inventory?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    sellingClass?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    suffix?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    cascadingIndicator?: string;
}
