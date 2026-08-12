
/**
 * documentInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DocumentInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeOfDocument?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    documentNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryOfIssue?: string;
}
