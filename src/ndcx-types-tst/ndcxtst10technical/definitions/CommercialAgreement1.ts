import { CodeshareDetails2 } from "./CodeshareDetails2";

/**
 * commercialAgreement
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CommercialAgreement1 {
    /** codeshareDetails */
    codeshareDetails?: CodeshareDetails2;
    /** otherCodeshareDetails[] */
    otherCodeshareDetails?: Array<CodeshareDetails2>;
}
