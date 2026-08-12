import { Alliance } from "./Alliance";
import { PrefLevel } from "./PrefLevel";

/**
 * AllianceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AllianceCriteria {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Alliance */
    Alliance?: Alliance;
    /** PrefLevel */
    PrefLevel?: PrefLevel;
}
