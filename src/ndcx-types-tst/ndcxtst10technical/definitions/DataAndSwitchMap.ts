import { CriteriaDetails3 } from "./CriteriaDetails3";

/**
 * dataAndSwitchMap
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DataAndSwitchMap {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    criteriaSetType?: string;
    /** criteriaDetails[] */
    criteriaDetails?: Array<CriteriaDetails3>;
}
