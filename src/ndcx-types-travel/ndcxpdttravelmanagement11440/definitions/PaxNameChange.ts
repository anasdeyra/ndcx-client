
/**
 * PaxNameChange
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaxNameChange {
    /** ID_Type|xs:token */
    PaxRefID?: string;
    /** SupplementNameType|xs:token|minLength,maxLength */
    SuffixName?: string;
    /** SupplementNameType|xs:token|minLength,maxLength */
    TitleName?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    GivenName?: Array<string>;
    /** ProperNameType|xs:token|minLength,maxLength */
    MiddleName?: Array<string>;
    /** ProperNameType|xs:token|minLength,maxLength */
    Surname?: string;
}
