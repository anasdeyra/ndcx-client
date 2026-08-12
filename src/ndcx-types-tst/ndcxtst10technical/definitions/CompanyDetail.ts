
/**
 * companyDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CompanyDetail {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    identification?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    secondIdentification?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    sourceCode?: string;
}
