
/**
 * criteriaDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CriteriaDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    value?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    attribute?: Array<string>;
}
