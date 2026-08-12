import { IdentityDoc3 } from "./IdentityDoc3";
import { Individual8 } from "./Individual8";
import { LoyaltyProgramAccount7 } from "./LoyaltyProgramAccount7";
import { Remark7 } from "./Remark7";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Pax1 {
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
    IdentityDoc?: Array<IdentityDoc3>;
    /** Individual */
    Individual?: Individual8;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount7>;
    /** Remark[] */
    Remark?: Array<Remark7>;
}
