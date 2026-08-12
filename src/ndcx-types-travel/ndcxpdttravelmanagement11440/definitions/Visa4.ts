
/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Visa4 {
    /** ID_Type|xs:token */
    VisaID?: string;
    /** CodeType|xs:token */
    VisaTypeCode?: string;
    /** DurationType|xs:duration */
    StayDuration?: string;
    /** DateType|xs:date */
    EnterBeforeDate?: Date;
    /** QtyType|xs:decimal */
    EntryQty?: number;
    /** CountryCodeType|CountryCodeContentType */
    HostCountryCode?: string;
    /** DateType|xs:date */
    IssueDate?: Date;
    /** CountryCodeType|CountryCodeContentType */
    IssuingCountryCode?: string;
}
