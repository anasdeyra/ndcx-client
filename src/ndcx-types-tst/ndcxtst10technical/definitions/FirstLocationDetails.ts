
/**
 * firstLocationDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FirstLocationDetails {
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    agency?: string;
}
