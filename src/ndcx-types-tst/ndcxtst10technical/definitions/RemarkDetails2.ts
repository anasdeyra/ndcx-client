
/**
 * remarkDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RemarkDetails2 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To120|xs:string|minLength,maxLength */
    freetext?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessFunction?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    language?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    source?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    encoding?: string;
}
