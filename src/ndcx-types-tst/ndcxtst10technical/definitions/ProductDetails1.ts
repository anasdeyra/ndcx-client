
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface ProductDetails1 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    identification?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    classOfService?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    subtype?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    description?: string;
}
