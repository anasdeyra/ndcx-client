import { ContactInfo3 } from "./ContactInfo3";
import { Foid } from "./Foid";
import { IdentityDoc1 } from "./IdentityDoc1";
import { EntitlementDocument } from "./EntitlementDocument";
import { Individual3 } from "./Individual3";
import { Language1 } from "./Language1";
import { LoyaltyProgramAccount2 } from "./LoyaltyProgramAccount2";
import { Remark2 } from "./Remark2";
import { RedressProgram1 } from "./RedressProgram1";

/**
 * Current
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Current {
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
    ContactInfo?: Array<ContactInfo3>;
    /** FOID */
    FOID?: Foid;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc1>;
    /** EntitlementDocument[] */
    EntitlementDocument?: Array<EntitlementDocument>;
    /** Individual */
    Individual?: Individual3;
    /** Language[] */
    Language?: Array<Language1>;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount2>;
    /** Remark[] */
    Remark?: Array<Remark2>;
    /** RedressProgram[] */
    RedressProgram?: Array<RedressProgram1>;
}
