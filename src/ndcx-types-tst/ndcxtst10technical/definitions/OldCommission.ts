
/**
 * oldCommission
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface OldCommission {
    /** NumericInteger_Length1To5|xs:integer|pattern */
    percentage?: string;
    /** NumericDecimal_Length1To10|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    vatIndicator?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    remitIndicator?: string;
}
