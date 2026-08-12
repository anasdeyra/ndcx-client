import { CriteriaDetails2 } from "./CriteriaDetails2";

/**
 * attribute
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Attribute2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    criteriaSetType?: string;
    /** criteriaDetails[] */
    criteriaDetails?: Array<CriteriaDetails2>;
}
