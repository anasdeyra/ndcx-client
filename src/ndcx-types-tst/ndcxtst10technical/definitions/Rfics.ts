import { CriteriaDetails4 } from "./CriteriaDetails4";

/**
 * rfics
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Rfics {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    criteriaSetType?: string;
    /** criteriaDetails */
    criteriaDetails?: CriteriaDetails4;
}
