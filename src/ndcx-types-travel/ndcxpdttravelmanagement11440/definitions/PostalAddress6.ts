
/**
 * PostalAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface PostalAddress6 {
    /** TextType|xs:string */
    LabelText?: string;
    /** TextType|xs:string */
    StreetText?: Array<string>;
    /** TextType|xs:string */
    BuildingRoomText?: string;
    /** CodeType|xs:token */
    PO_BoxCode?: string;
    /** CodeType|xs:token */
    PostalCode?: string;
    /** NameType|xs:token */
    CityName?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    CountrySubDivisionName?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
    CountryName?: string;
    /** CountryCodeContentType|xs:token|pattern */
    CountryCode?: string;
}
