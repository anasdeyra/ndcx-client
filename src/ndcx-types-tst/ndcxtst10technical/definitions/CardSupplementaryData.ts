import { CriteriaDetails3 } from "./CriteriaDetails3";

/**
 * cardSupplementaryData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CardSupplementaryData {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    criteriaSetType?: string;
    /** criteriaDetails */
    criteriaDetails?: CriteriaDetails3;
}
