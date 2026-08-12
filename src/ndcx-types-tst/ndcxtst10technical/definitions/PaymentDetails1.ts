
/**
 * paymentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaymentDetails1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    methodCode?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    purposeCode?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    date?: string;
}
