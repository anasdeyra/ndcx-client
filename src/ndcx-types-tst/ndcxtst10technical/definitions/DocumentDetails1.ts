
/**
 * documentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DocumentDetails1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryOfIssue?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    expiryDate?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    issueDate?: string;
}
