import { CodeShareDetails } from "./CodeShareDetails";

/**
 * commercialAgreement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CommercialAgreement {
    /** codeshareDetails */
    codeshareDetails?: CodeShareDetails;
    /** otherCodeshareDetails[] */
    otherCodeshareDetails?: Array<CodeShareDetails>;
}
