
/**
 * account
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Account2 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    costNumber?: string;
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    companyNumber?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    clientReference?: string;
    /** AlphaNumericString_Length1To109|xs:string|minLength,maxLength */
    gSTTaxDetails?: string;
}
