
/**
 * structuredRemark
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface StructuredRemark {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    category?: string;
    /** AlphaNumericString_Length1To127|xs:string|minLength,maxLength */
    freetext?: string;
}
