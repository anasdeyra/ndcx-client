import { Org1 } from "./Org1";
import { MarketingCarrier2 } from "./MarketingCarrier2";

/**
 * BookingEntity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface BookingEntity1 {
    /** Org */
    Org?: Org1;
    /** Carrier */
    Carrier?: MarketingCarrier2;
}
