import { ContactInfo7 } from "./ContactInfo7";
import { Foid1 } from "./Foid1";
import { IdentityDoc2 } from "./IdentityDoc2";
import { EntitlementDocument1 } from "./EntitlementDocument1";
import { Individual7 } from "./Individual7";
import { Language2 } from "./Language2";
import { LoyaltyProgramAccount6 } from "./LoyaltyProgramAccount6";
import { Remark6 } from "./Remark6";
import { RedressProgram2 } from "./RedressProgram2";

/**
 * Current
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Current1 {
    /** ID_Type|xs:token */
    PaxID?: string;
    /** IATA_PTC_CodeType|xs:string|pattern */
    PTC?: string;
    /** xs:decimal */
    AgeMeasure?: number;
    /** DateType|xs:date */
    Birthdate?: Date;
    /** CountryCodeType|CountryCodeContentType */
    ResidenceCountryCode?: string;
    /** CountryCodeType|CountryCodeContentType */
    CitizenshipCountryCode?: string;
    /** TextType|xs:string */
    ProfileID_Text?: string;
    /** IndType|xs:boolean */
    ProfileConsentInd?: boolean;
    /** ID_Type|xs:token */
    PaxRefID?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo7>;
    /** FOID */
    FOID?: Foid1;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc2>;
    /** EntitlementDocument[] */
    EntitlementDocument?: Array<EntitlementDocument1>;
    /** Individual */
    Individual?: Individual7;
    /** Language[] */
    Language?: Array<Language2>;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount6>;
    /** Remark[] */
    Remark?: Array<Remark6>;
    /** RedressProgram[] */
    RedressProgram?: Array<RedressProgram2>;
}
