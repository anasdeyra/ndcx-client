
/**
 * discount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Discount {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    adjustmentReason?: string;
    /** NumericInteger_Length2To2|xs:integer|pattern */
    percentage?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    staffNumber?: string;
    /** AlphaString_Length1To30|xs:string|minLength,maxLength */
    staffName?: string;
}
