import { MarketingCarrier } from "./MarketingCarrier";
import { Org } from "./Org";

/**
 * BookingEntity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BookingEntity {
    /** Carrier */
    Carrier?: MarketingCarrier;
    /** Org */
    Org?: Org;
}
