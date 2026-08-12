import { MarketingCarrier8 } from "./MarketingCarrier8";
import { PrefLevel1 } from "./PrefLevel1";

/**
 * CarrierCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface CarrierCriteria1 {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Carrier */
    Carrier?: MarketingCarrier8;
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
}
