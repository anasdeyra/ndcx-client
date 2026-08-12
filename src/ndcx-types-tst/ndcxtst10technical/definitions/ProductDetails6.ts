
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProductDetails6 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    productCategory?: string;
    /** AlphaNumericString_Length1To14|xs:string|minLength,maxLength */
    productCode?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    addOnIndicator?: string;
    /** AlphaNumericString_Length1To188|xs:string|minLength,maxLength */
    productDescription?: string;
}
