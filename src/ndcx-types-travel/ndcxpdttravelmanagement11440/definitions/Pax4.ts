import { ContactInfo12 } from "./ContactInfo12";
import { Foid4 } from "./Foid4";
import { IdentityDoc7 } from "./IdentityDoc7";
import { Individual12 } from "./Individual12";
import { Language4 } from "./Language4";
import { LoyaltyProgramAccount10 } from "./LoyaltyProgramAccount10";
import { RedressProgram4 } from "./RedressProgram4";
import { Remark10 } from "./Remark10";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Pax4 {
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
    /** ContactInfo */
    ContactInfo?: ContactInfo12;
    /** FOID */
    FOID?: Foid4;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc7>;
    /** Individual */
    Individual?: Individual12;
    /** Language[] */
    Language?: Array<Language4>;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount10>;
    /** RedressProgram[] */
    RedressProgram?: Array<RedressProgram4>;
    /** Remark[] */
    Remark?: Array<Remark10>;
}
