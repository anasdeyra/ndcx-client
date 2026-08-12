
/**
 * companyIdentity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CompanyIdentity1 {
    /** AlphaNumericString_Length0To4|xs:string|minLength,maxLength */
    carrierQualifier?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    carrierId?: Array<string>;
}
