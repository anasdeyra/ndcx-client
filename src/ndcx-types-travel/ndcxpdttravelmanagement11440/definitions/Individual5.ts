
/**
 * Individual
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Individual5 {
    /** ID_Type|xs:token */
    IndividualID?: string;
    /** DateType|xs:date */
    Birthdate?: Date;
    /** TextType|xs:string */
    BirthplaceText?: string;
    /** GenderCodeContentType|xs:token|M,F,X */
    GenderCode?: string;
    /** SupplementNameValue|xs:token|minLength,maxLength */
    TitleName?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    GivenName?: Array<string>;
    /** ProperNameValue|xs:token|minLength,maxLength */
    MiddleName?: Array<string>;
    /** ProperNameValue|xs:token|minLength,maxLength */
    Surname?: string;
    /** SupplementNameValue|xs:token|minLength,maxLength */
    SuffixName?: string;
}
