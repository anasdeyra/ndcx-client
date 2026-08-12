import { MarketingCarrier } from "./MarketingCarrier";
import { PrefLevel } from "./PrefLevel";

/**
 * CarrierCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CarrierCriteria {
    /** ProductDetailsCodeType|ProductDetailsCodeContentType */
    GeographicalIndTypeCode?: string;
    /** FlightHaulCodeType|FlightHaulTypeCodeContentType */
    FlightHaulTypeCode?: string;
    /** Carrier */
    Carrier?: MarketingCarrier;
    /** PrefLevel */
    PrefLevel?: PrefLevel;
}
