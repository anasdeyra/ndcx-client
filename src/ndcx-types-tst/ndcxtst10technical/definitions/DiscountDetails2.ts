
/**
 * discountDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DiscountDetails2 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    discountCode?: string;
    /** NumericInteger_Length1To8|xs:integer|pattern */
    percentage?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    beneficiary?: string;
    /** NumericInteger_Length1To15|xs:integer|pattern */
    unitQuantity?: string;
}
