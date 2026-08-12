
/**
 * traveller
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Traveller3 {
    /** AlphaNumericString_Length1To57|xs:string|minLength,maxLength */
    surname?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericInteger_Length1To2|xs:integer|pattern */
    quantity?: string;
}
