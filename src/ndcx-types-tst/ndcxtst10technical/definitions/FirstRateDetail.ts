
/**
 * firstRateDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FirstRateDetail {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
}
