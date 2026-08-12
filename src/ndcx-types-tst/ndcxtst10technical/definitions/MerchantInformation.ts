
/**
 * merchantInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MerchantInformation {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyCode?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    companyNumericCode?: string;
}
