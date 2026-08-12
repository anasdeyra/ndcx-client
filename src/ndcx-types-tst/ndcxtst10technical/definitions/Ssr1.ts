
/**
 * ssr
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Ssr1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    quantity?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    indicator?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    processingIndicator?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    boardpoint?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    offpoint?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
