import { Visa6 } from "./Visa6";
import { Individual11 } from "./Individual11";

/**
 * IdentityDoc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface IdentityDoc6 {
    /** CodeType|xs:token */
    IdentityDocNumber?: string;
    /** IdentityDocTypeCodeType|xs:string */
    IdentityDocTypeCode?: string;
    /** CountryCodeType|CountryCodeContentType */
    IssuingCountryCode?: string;
    /** SupplementNameType|xs:token|minLength,maxLength */
    TitleName?: string;
    /** CountryCodeType|CountryCodeContentType */
    CitizenshipCountryCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    GivenName?: Array<string>;
    /** CountryCodeType|CountryCodeContentType */
    ResidenceCountryCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    MiddleName?: Array<string>;
    /** ProperNameType|xs:token|minLength,maxLength */
    Surname?: string;
    /** SupplementNameType|xs:token|minLength,maxLength */
    SuffixName?: string;
    /** DateType|xs:date */
    Birthdate?: Date;
    /** TextType|xs:string */
    BirthplaceText?: string;
    /** GenderCodeType|GenderCodeContentType */
    GenderCode?: string;
    /** DateType|xs:date */
    IssueDate?: Date;
    /** DateType|xs:date */
    ExpiryDate?: Date;
    /** Visa[] */
    Visa?: Array<Visa6>;
    /** Individual[] */
    Individual?: Array<Individual11>;
}
