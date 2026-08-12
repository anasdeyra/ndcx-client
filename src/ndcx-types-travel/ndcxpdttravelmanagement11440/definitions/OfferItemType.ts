import { BaggageItem } from "./BaggageItem";
import { DetailedFlightItem } from "./DetailedFlightItem";
import { OtherItem } from "./OtherItem";
import { SeatItem } from "./SeatItem";

/**
 * OfferItemType
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OfferItemType {
    /** BaggageItem */
    BaggageItem?: BaggageItem;
    /** DetailedFlightItem */
    DetailedFlightItem?: DetailedFlightItem;
    /** OtherItem */
    OtherItem?: OtherItem;
    /** SeatItem */
    SeatItem?: SeatItem;
}
