
/**
 * corporateId
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CorporateId1 {
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    corporateQualifier?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    identity?: Array<string>;
}
