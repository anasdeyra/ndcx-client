import { CriteriaDetails1 } from "./CriteriaDetails1";

/**
 * value
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Value {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    ref?: string;
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    value?: string;
    /** criteriaDetails[] */
    criteriaDetails?: Array<CriteriaDetails1>;
}
