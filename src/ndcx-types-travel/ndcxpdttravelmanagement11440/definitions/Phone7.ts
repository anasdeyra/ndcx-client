
/**
 * Phone
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Phone7 {
    /** TextType|xs:string */
    LabelText?: string;
    /** CountryDialingCodeType|CountryDialingCodeContentType */
    CountryDialingCode?: string;
    /** NumberType|xs:decimal */
    AreaCodeNumber?: number;
    /** NumberType|xs:decimal */
    PhoneNumber?: number;
    /** TextType|xs:string */
    PhoneNumberText?: string;
    /** NumberType|xs:decimal */
    ExtensionNumber?: number;
}
