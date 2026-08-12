import { LoyaltyProgramAccount5 } from "./LoyaltyProgramAccount5";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface LoyaltyRedemption5 {
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount5;
}
