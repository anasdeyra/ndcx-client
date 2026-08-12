import { Visa4 } from "./Visa4";

/**
 * IdentityDoc
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface IdentityDoc4 {
    /** ID_Type|xs:token */
    IdentityDocID?: string;
    /** IdentityDocTypeCodeType|IdentityDocTypeCodeContentType */
    IdentityDocTypeCode?: string;
    /** CountryCodeType|CountryCodeContentType */
    IssuingCountryCode?: string;
    /** CountryCodeType|CountryCodeContentType */
    CitizenshipCountryCode?: string;
    /** CountryCodeType|CountryCodeContentType */
    ResidenceCountryCode?: string;
    /** SupplementNameType|xs:token|minLength,maxLength */
    TitleName?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    GivenName?: Array<string>;
    /** DateType|xs:date */
    IssueDate?: Date;
    /** DateType|xs:date */
    ExpiryDate?: Date;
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
    /** Visa[] */
    Visa?: Array<Visa4>;
}
