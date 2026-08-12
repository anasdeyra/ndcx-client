
/**
 * paxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaxDetails1 {
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    surname?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    gender?: string;
}
