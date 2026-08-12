import { MarketingCarrier11 } from "./MarketingCarrier11";
import { PrefLevel3 } from "./PrefLevel3";

/**
 * CarrierCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CarrierCriteria2 {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Carrier */
    Carrier?: MarketingCarrier11;
    /** PrefLevel */
    PrefLevel?: PrefLevel3;
}
