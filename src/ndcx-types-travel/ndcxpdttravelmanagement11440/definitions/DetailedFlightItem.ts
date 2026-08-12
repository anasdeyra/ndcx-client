import { Price1 } from "./Price1";
import { OriginDestination } from "./OriginDestination";
import { FareDetail } from "./FareDetail";

/**
 * DetailedFlightItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DetailedFlightItem {
    /** Price */
    Price?: Price1;
    /** OriginDestination[] */
    OriginDestination?: Array<OriginDestination>;
    /** FareDetail */
    FareDetail?: FareDetail;
}
