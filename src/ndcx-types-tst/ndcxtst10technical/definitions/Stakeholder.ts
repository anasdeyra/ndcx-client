import { StakeholderDetails } from "./StakeholderDetails";
import { CompanyIdentification } from "./CompanyIdentification";
import { Office } from "./Office";

/**
 * stakeholder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface Stakeholder {
    /** stakeholderDetails */
    stakeholderDetails?: StakeholderDetails;
    /** companyIdentification */
    companyIdentification?: CompanyIdentification;
    /** office */
    office?: Office;
}
