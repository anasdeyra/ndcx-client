
/**
 * passenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Passenger1 {
    /** AlphaNumericString_Length1To56|xs:string|minLength,maxLength */
    firstName?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    infantIndicator?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    identificationCode?: string;
}
