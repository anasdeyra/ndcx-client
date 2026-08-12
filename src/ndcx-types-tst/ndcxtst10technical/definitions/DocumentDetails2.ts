
/**
 * documentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DocumentDetails2 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    date?: string;
}
