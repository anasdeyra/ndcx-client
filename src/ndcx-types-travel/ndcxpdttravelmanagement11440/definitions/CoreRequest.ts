import { Offer4 } from "./Offer4";
import { Order7 } from "./Order7";

/**
 * CoreRequest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CoreRequest {
    /** Offer */
    Offer?: Offer4;
    /** Order */
    Order?: Order7;
}
