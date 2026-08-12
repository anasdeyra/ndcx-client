import { Alliance10 } from "./Alliance10";
import { Carrier2 } from "./Carrier2";

/**
 * LoyaltyProgramAccount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface LoyaltyProgramAccount11 {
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
    Alliance?: Alliance10;
    /** Carrier */
    Carrier?: Carrier2;
}
