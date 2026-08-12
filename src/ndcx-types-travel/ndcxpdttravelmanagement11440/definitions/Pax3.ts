import { IdentityDoc6 } from "./IdentityDoc6";
import { Individual11 } from "./Individual11";
import { Remark9 } from "./Remark9";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Pax3 {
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
    IdentityDoc?: Array<IdentityDoc6>;
    /** Individual */
    Individual?: Individual11;
    /** Remark[] */
    Remark?: Array<Remark9>;
}
