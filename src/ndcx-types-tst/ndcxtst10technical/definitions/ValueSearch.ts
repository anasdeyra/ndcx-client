import { CriteriaDetails } from "./CriteriaDetails";

/**
 * valueSearch
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ValueSearch {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    ref?: string;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    criteriaName?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    criteriaCode?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    value?: string;
    /** criteriaDetails[] */
    criteriaDetails?: Array<CriteriaDetails>;
}
