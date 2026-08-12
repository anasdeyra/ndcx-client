
/**
 * categoryDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CategoryDetail {
    /** NumericInteger_Length1To3|xs:integer|pattern */
    categoryNum1?: string;
    /** AlphaNumericString_Length1To16|xs:string|minLength,maxLength */
    categoryName?: string;
}
