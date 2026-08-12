
/**
 * providerPerTransportation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ProviderPerTransportation1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    carbonEmissionProviderCd?: string;
    /** AlphaString_Length1To6|xs:string|minLength,maxLength */
    computationMethod?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    transportationModeType?: Array<string>;
}
