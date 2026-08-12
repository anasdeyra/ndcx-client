
/**
 * PostalAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PostalAddress11 {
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
    /** ProperNameType|xs:token|minLength,maxLength */
    CountrySubDivisionName?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    CountryName?: string;
    /** CountryCodeType|CountryCodeContentType */
    CountryCode?: string;
}
