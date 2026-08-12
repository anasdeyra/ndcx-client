
/**
 * associatedChargesInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AssociatedChargesInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    chargeUnitCode?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
    /** NumericDecimal_Length1To10|xs:decimal */
    percentage?: number;
}
