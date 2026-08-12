import { MarketingCarrier9 } from "./MarketingCarrier9";

/**
 * LoyaltyProgramAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface LoyaltyProgramAccount8 {
    /** NameType|xs:token */
    ProgramName?: string;
    /** CodeType|xs:token */
    ProgramCode?: string;
    /** CodeType|xs:token */
    AccountNumber?: string;
    /** ID_Type|xs:token */
    SignInID?: string;
    /** Carrier */
    Carrier?: MarketingCarrier9;
}
