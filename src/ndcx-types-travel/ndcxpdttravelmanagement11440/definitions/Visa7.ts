import { Country12 } from "./Country12";
import { CountrySubDivision8 } from "./CountrySubDivision8";

/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Visa7 {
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
    Country?: Country12;
    /** CountrySub-Division[] */
    "CountrySub-Division"?: Array<CountrySubDivision8>;
}
