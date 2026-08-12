import { ContactInfo10 } from "./ContactInfo10";
import { Foid3 } from "./Foid3";
import { IdentityDoc5 } from "./IdentityDoc5";
import { Individual10 } from "./Individual10";
import { Language3 } from "./Language3";
import { LoyaltyProgramAccount9 } from "./LoyaltyProgramAccount9";
import { RedressProgram3 } from "./RedressProgram3";
import { Remark8 } from "./Remark8";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Pax2 {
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
    ContactInfo?: ContactInfo10;
    /** FOID */
    FOID?: Foid3;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc5>;
    /** Individual */
    Individual?: Individual10;
    /** Language[] */
    Language?: Array<Language3>;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount9>;
    /** RedressProgram[] */
    RedressProgram?: Array<RedressProgram3>;
    /** Remark[] */
    Remark?: Array<Remark8>;
}
