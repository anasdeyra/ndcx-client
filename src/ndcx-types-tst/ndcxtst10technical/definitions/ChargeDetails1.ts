
/**
 * chargeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ChargeDetails1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** NumericDecimal_Length1To12|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    description?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    numberInParty?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    comment?: string;
}
