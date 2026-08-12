
/**
 * fareElement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FareElement1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    primaryCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    connection?: string;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    notValidBefore?: string;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    notValidAfter?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    baggageAllowance?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    fareBasis?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    ticketDesignator?: string;
}
