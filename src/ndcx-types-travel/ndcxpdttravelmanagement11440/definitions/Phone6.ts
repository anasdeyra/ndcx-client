
/**
 * Phone
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Phone6 {
    /** TextType|xs:string */
    LabelText?: string;
    /** CountryDialingCodeContentType|xs:token */
    CountryDialingCode?: string;
    /** NumberType|xs:decimal */
    AreaCodeNumber?: number;
    /** NumberType|xs:decimal */
    PhoneNumber?: number;
    /** NumberType|xs:decimal */
    ExtensionNumber?: number;
}
