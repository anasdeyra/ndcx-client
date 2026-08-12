import { Alliance9 } from "./Alliance9";
import { PrefLevel3 } from "./PrefLevel3";

/**
 * AllianceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface AllianceCriteria2 {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Alliance */
    Alliance?: Alliance9;
    /** PrefLevel */
    PrefLevel?: PrefLevel3;
}
