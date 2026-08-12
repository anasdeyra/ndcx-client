import { Alliance } from "./Alliance";
import { MarketingCarrier } from "./MarketingCarrier";

/**
 * LoyaltyProgramAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface LoyaltyProgramAccount {
    /** NameType|xs:token */
    ProgramName?: string;
    /** CodeType|xs:token */
    ProgramCode?: string;
    /** CodeType|xs:token */
    AccountNumber?: string;
    /** UniformResourceID_Type|xs:anyURI */
    URL?: string;
    /** ID_Type|xsd:token */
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
    Alliance?: Alliance;
    /** Carrier */
    Carrier?: MarketingCarrier;
}
