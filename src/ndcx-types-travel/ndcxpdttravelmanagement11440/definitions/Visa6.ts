import { Country11 } from "./Country11";
import { CountrySubDivision7 } from "./CountrySubDivision7";

/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Visa6 {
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
    Country?: Country11;
    /** CountrySub-Division[] */
    "CountrySub-Division"?: Array<CountrySubDivision7>;
}
