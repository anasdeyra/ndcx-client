
/**
 * commissionDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CommissionDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** NumericInteger_Length1To8|xs:integer|pattern */
    rate?: string;
    /** NumericInteger_Length1To8|xs:integer|pattern */
    dealNumber?: string;
}
