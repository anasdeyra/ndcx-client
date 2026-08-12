import { Country7 } from "./Country7";
import { CountrySubDivision4 } from "./CountrySubDivision4";

/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Visa2 {
    /** ID_Type|xs:token */
    VisaID?: string;
    /** CodeType|xs:token */
    VisaNumber?: string;
    /** CodeType|xs:token */
    VisaTypeCode?: string;
    /** OrdinalType|xs:integer */
    DurationOfStay?: number;
    /** DateType|xs:date */
    EnterBeforeDate?: Date;
    /** QtyType|xs:decimal */
    EntryQty?: number;
    /** Country */
    Country?: Country7;
    /** CountrySub-Division[] */
    "CountrySub-Division"?: Array<CountrySubDivision4>;
    /** CountryCodeType|CountryCodeContentType */
    HostCountryCode?: string;
    /** DateType|xs:date */
    IssueDate?: Date;
    /** CountryCodeType|CountryCodeContentType */
    IssuingCountryCode?: string;
}
