
/**
 * companyInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CompanyInfo {
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    companyCode?: string;
    /** NumericInteger_Length2To4|xs:integer|pattern */
    companyNumericCode?: string;
}
