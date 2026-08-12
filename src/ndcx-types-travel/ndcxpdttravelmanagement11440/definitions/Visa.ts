import { Country } from "./Country";
import { CountrySubDivision } from "./CountrySubDivision";

/**
 * Visa
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Visa {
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
    Country?: Country;
    /** CountrySub-Division[] */
    "CountrySub-Division"?: Array<CountrySubDivision>;
}
