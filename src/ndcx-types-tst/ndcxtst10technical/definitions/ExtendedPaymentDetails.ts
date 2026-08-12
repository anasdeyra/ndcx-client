
/**
 * extendedPaymentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ExtendedPaymentDetails {
    /** NumericInteger_Length1To9|xs:integer|pattern */
    instalmentsNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    instalmentsFrequency?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    instalmentsStartDate?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    instalmentsDatrDateFormat?: string;
}
