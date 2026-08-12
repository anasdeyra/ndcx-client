
/**
 * feeTaxDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FeeTaxDetails {
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    rate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: Array<string>;
}
