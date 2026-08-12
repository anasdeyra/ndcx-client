
/**
 * property
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Property {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    providerName?: string;
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To40|xs:string|minLength,maxLength */
    name?: string;
}
