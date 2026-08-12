
/**
 * statusInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface StatusInformation1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    indicator?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    description?: string;
}
