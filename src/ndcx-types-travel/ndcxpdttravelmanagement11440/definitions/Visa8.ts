import { Country13 } from "./Country13";
import { CountrySubDivision9 } from "./CountrySubDivision9";

/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Visa8 {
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
    Country?: Country13;
    /** CountrySub-Division[] */
    "CountrySub-Division"?: Array<CountrySubDivision9>;
}
