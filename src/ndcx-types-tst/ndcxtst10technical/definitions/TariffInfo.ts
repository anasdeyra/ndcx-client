
/**
 * tariffInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TariffInfo {
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    fareBasisCode?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    fareBaseAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
}
