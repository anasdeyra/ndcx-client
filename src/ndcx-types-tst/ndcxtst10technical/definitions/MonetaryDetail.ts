
/**
 * monetaryDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MonetaryDetail {
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    amountType?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
}
