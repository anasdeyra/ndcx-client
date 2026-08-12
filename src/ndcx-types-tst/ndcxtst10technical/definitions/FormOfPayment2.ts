
/**
 * formOfPayment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FormOfPayment2 {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    indicator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    vendorCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    creditCardNumber?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    expiryDate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    extendedPayment?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    fopFreeText?: string;
}
