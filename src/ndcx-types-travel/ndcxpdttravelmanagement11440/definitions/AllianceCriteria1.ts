import { Alliance6 } from "./Alliance6";
import { PrefLevel1 } from "./PrefLevel1";

/**
 * AllianceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface AllianceCriteria1 {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Alliance */
    Alliance?: Alliance6;
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
}
