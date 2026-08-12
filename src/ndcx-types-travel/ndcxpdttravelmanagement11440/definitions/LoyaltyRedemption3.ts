import { LoyaltyProgramAccount3 } from "./LoyaltyProgramAccount3";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface LoyaltyRedemption3 {
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount3;
}
