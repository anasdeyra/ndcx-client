import { CorporateId1 } from "./CorporateId1";
import { CorporateCodeCompanyLists } from "./CorporateCodeCompanyLists";

/**
 * corporate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface Corporate {
    /** corporateId[] */
    corporateId?: Array<CorporateId1>;
    /** corporateCodeCompanyLists */
    corporateCodeCompanyLists?: CorporateCodeCompanyLists;
}
