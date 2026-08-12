
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ProductDetails2 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    identification?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    classOfService?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    subtype?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    description?: string;
}
