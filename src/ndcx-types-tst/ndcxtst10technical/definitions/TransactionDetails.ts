
/**
 * transactionDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TransactionDetails {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    issueIndicator?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    transmissionControlNumber?: string;
}
