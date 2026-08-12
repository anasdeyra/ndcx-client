
/**
 * paymentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaymentDetails {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    formOfPaymentCode?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    paymentType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    serviceToPay?: string;
    /** AlphaNumericString_Length1To31|xs:string|minLength,maxLength */
    referenceNumber?: string;
}
