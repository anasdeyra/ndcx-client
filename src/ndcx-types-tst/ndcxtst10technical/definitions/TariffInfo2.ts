
/**
 * tariffInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TariffInfo2 {
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    rateType?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    ratePlanIndicator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    amountType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    rateChangeIndicator?: string;
}
