
/**
 * commissionDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CommissionDetails1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
}
