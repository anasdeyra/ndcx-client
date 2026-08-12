
/**
 * Phone
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Phone12 {
    /** TextType|xs:string */
    LabelText?: string;
    /** CountryDialingCodeType|CountryDialingCodeContentType */
    CountryDialingCode?: string;
    /** NumberType|xs:decimal */
    AreaCodeNumber?: number;
    /** NumberType|xs:decimal */
    PhoneNumber?: number;
    /** NumberType|xs:decimal */
    ExtensionNumber?: number;
}
