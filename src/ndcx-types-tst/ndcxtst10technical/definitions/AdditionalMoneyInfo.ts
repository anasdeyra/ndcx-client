
/**
 * additionalMoneyInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface AdditionalMoneyInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericInteger_Length1To18|xs:integer|pattern */
    amount?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    locationId?: string;
}
