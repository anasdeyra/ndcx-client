
/**
 * specialRequirementsInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SpecialRequirementsInfo {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    ssrCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    actionCode?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    numberInParty?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    airlineCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    otherServiceType?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    boardPoint?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    offPoint?: string;
    /** AlphaNumericString_Length1To109|xs:string|minLength,maxLength */
    serviceFreeText?: Array<string>;
}
