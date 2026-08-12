
/**
 * productDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRRET_21_1_1A`
 */
export interface ProductDetails7 {
    /** NumericInteger_Length1To4|xs:integer|pattern */
    identification?: string;
    /** AlphaString_Length2To2|xs:string|minLength,maxLength */
    classOfService?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    subtype?: string;
}
