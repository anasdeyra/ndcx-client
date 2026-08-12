import { LoyaltyProgramAccount2 } from "./LoyaltyProgramAccount2";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface LoyaltyRedemption2 {
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount2;
}
