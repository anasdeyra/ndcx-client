
/**
 * companyIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CompanyIdentification1 {
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    marketingCompany?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    operatingCompany?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    otherCompany?: string;
}
