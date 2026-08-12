
/**
 * addressDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AddressDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    format?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    line1?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    line2?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    line4?: string;
}
