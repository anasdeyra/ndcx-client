
/**
 * itemNumberDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ItemNumberDetails1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    responsibleAgency?: string;
}
