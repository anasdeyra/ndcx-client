import { LoyaltyProgramAccount7 } from "./LoyaltyProgramAccount7";

/**
 * LoyaltyRedemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface LoyaltyRedemption6 {
    /** CodeType|xs:token */
    AccountNumber?: string;
    /** NumberType|xs:decimal */
    CertificateNumber?: Array<number>;
    /** xs:decimal */
    LoyaltyCurAmount?: number;
    /** LoyaltyProgramAccount */
    LoyaltyProgramAccount?: LoyaltyProgramAccount7;
}
