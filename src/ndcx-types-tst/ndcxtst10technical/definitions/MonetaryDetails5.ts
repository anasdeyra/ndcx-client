
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryDetails5 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeQualifier?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
}
