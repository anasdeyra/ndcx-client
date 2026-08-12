
/**
 * fareBasisDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FareBasisDetails {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    rateTariffClass?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rateTariffIndicator?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    otherRateTariffClass?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    otherRateTariffIndicator?: string;
}
