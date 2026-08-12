
/**
 * ssr
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Ssr {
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
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    boardpoint?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    offpoint?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freetext?: Array<string>;
}
