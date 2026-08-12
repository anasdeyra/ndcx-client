import { Alliance8 } from "./Alliance8";
import { MarketingCarrier10 } from "./MarketingCarrier10";

/**
 * LoyaltyProgramAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface LoyaltyProgramAccount9 {
    /** NameType|xs:token */
    ProgramName?: string;
    /** CodeType|xs:token */
    ProgramCode?: string;
    /** CodeType|xs:token */
    AccountNumber?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** ID_Type|xs:token */
    SignInID?: string;
    /** CodeType|xs:token */
    TierCode?: string;
    /** NameType|xs:token */
    TierName?: string;
    /** TextType|xs:string */
    TierPriorityText?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    ProviderName?: string;
    /** Alliance */
    Alliance?: Alliance8;
    /** Carrier */
    Carrier?: MarketingCarrier10;
}
