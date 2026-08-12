
/**
 * fareDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FareDetails4 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericDecimal_Length1To8|xs:decimal */
    rate?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    country?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareCategory?: string;
}
