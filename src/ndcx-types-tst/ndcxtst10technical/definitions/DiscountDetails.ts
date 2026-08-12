
/**
 * discountDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface DiscountDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateCategory?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** NumericDecimal_Length1To8|xs:decimal */
    percentage?: number;
}
