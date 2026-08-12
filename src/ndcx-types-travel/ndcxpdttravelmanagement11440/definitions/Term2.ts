import { AvailablePeriod2 } from "./AvailablePeriod2";
import { Descriptions5 } from "./Descriptions5";
import { GroupSize2 } from "./GroupSize2";
import { OrderingQuantity2 } from "./OrderingQuantity2";

/**
 * Term
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Term2 {
    /** AvailablePeriod */
    AvailablePeriod?: AvailablePeriod2;
    /** Descriptions */
    Descriptions?: Descriptions5;
    /** GroupSize */
    GroupSize?: GroupSize2;
    /** OrderingQuantity */
    OrderingQuantity?: OrderingQuantity2;
}
