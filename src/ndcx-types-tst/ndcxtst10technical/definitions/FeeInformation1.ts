
/**
 * feeInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FeeInformation1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    feeType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    feeAmountType?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    feeAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    feeCurrency?: string;
}
