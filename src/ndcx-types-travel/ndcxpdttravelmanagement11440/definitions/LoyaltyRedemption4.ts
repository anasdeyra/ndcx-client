import { LoyaltyProgramAccount4 } from "./LoyaltyProgramAccount4";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface LoyaltyRedemption4 {
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount4;
}
