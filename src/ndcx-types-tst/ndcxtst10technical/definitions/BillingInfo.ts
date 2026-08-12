
/**
 * billingInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BillingInfo {
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    billingDetails?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    billingQualifier?: string;
}
