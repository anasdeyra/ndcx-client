
/**
 * applicationErrorDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ApplicationErrorDetail2 {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    applicationErrorCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codeListQualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codeListResponsibleAgency?: string;
}
