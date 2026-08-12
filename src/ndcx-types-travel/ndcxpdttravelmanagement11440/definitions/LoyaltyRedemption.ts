import { LoyaltyProgramAccount1 } from "./LoyaltyProgramAccount1";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface LoyaltyRedemption {
    /** CodeType|xs:token */
    AccountNumber?: string;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount1;
}
