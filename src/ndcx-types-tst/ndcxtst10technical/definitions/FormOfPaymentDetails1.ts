
/**
 * formOfPaymentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FormOfPaymentDetails1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** NumericDecimal_Length1To12|xs:decimal */
    chargedAmount?: number;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    creditCardNumber?: string;
}
