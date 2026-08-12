
/**
 * creditCardInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CreditCardInformation {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    name?: string;
    /** NumericInteger_Length1To20|xs:integer|pattern */
    cardNumber?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    expireDate?: string;
}
