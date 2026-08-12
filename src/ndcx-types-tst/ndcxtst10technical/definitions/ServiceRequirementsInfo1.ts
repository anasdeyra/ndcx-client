
/**
 * serviceRequirementsInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ServiceRequirementsInfo1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    serviceClassification?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceStatus?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    serviceNumberOfInstances?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceMarketingCarrier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceGroup?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceSubGroup?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    serviceFreeText?: Array<string>;
}
