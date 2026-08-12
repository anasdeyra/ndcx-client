
/**
 * tariffInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TariffInfo1 {
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    amountType?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    totalAmount?: number;
}
