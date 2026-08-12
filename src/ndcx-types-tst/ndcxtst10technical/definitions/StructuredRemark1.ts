
/**
 * structuredRemark
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface StructuredRemark1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    category?: string;
    /** AlphaNumericString_Length1To127|xs:string|minLength,maxLength */
    freetext?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    encoding?: string;
}
