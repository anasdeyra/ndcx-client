
/**
 * formOfPayment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FormOfPayment1 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    indicator?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    vendorCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    creditCardNumber?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    expiryDate?: string;
    /** AlphaNumericString_Length1To17|xs:string|minLength,maxLength */
    approvalCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    sourceOfApproval?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    authorisedAmount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    addressVerification?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    customerAccount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    extendedPayment?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    fopFreeText?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    membershipStatus?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    transactionInfo?: string;
}
