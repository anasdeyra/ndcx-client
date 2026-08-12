import { ContactInfo } from "./ContactInfo";
import { IdentityDoc } from "./IdentityDoc";
import { Individual } from "./Individual";
import { Language } from "./Language";
import { LoyaltyProgramAccount } from "./LoyaltyProgramAccount";
import { RedressProgram } from "./RedressProgram";
import { Remark } from "./Remark";

/**
 * Pax
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Pax {
    /** ID_Type|xsd:token */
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
    /** ID_Type|xsd:token */
    PaxRefID?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc>;
    /** Individual */
    Individual?: Individual;
    /** Language[] */
    Language?: Array<Language>;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount>;
    /** RedressProgram[] */
    RedressProgram?: Array<RedressProgram>;
    /** Remark[] */
    Remark?: Array<Remark>;
}
