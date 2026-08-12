
/**
 * countryInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CountryInfo {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    geographicalZone?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    countryCode?: Array<string>;
}
