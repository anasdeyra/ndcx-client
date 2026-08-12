
/**
 * errorDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TNLRES_00_1_1A`
 */
export interface ErrorDetail {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    errorCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    responsibleAgency?: string;
}
