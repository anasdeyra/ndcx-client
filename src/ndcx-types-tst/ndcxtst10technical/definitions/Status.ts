
/**
 * status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Status {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    advisoryTypeInfo?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    notification?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    notification2?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    description?: string;
}
