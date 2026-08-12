
/**
 * ferryProviderInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FerryProviderInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    travelSector?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    companyCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyName?: string;
}
