import { LoyaltyProgramAccount8 } from "./LoyaltyProgramAccount8";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface LoyaltyRedemption7 {
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount8;
}
