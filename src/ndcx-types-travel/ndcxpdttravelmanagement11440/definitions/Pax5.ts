import { IdentityDoc8 } from "./IdentityDoc8";
import { Individual13 } from "./Individual13";
import { LoyaltyProgramAccount11 } from "./LoyaltyProgramAccount11";
import { Remark11 } from "./Remark11";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Pax5 {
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
    ContactInfoRefID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: string;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc8>;
    /** Individual */
    Individual?: Individual13;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount11>;
    /** Remark[] */
    Remark?: Array<Remark11>;
}
