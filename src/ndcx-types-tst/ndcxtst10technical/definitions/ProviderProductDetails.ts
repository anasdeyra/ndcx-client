
/**
 * providerProductDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProviderProductDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyCode?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    countryCode?: string;
    /** AlphaNumericString_Length1To60|xs:string|minLength,maxLength */
    extraReference?: Array<string>;
}
