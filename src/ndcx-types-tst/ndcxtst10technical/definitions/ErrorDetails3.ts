
/**
 * errorDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ErrorDetails3 {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    errorCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    errorCategory?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    errorCodeOwner?: string;
}
