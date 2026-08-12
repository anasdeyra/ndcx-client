
/**
 * fareCalculationCodeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FareCalculationCodeDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    otherLocationCode?: string;
    /** NumericDecimal_Length1To8|xs:decimal */
    rate?: number;
}
