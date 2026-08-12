
/**
 * generalInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface GeneralInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    tstReferenceNumber?: string;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    tstCreationDate?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    salesIndicator?: string;
}
