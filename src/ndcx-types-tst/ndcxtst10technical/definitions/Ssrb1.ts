
/**
 * ssrb
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Ssrb1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    data?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    crossRef?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    seatType?: Array<string>;
}
