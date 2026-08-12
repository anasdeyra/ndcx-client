
/**
 * fop
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Fop {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    identification?: string;
    /** NumericDecimal_Length1To9|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    creditCardCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    accountNumber?: string;
    /** Date_MMYY|xs:string|pattern */
    expiryDate?: string;
    /** AlphaNumericString_Length1To8|xs:string|minLength,maxLength */
    approvalCode?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    customerAccountNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    paymentTimeReference?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freetext?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currencyCode?: string;
}
