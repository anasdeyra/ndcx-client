import { AvailablePeriod1 } from "./AvailablePeriod1";
import { Descriptions2 } from "./Descriptions2";
import { GroupSize1 } from "./GroupSize1";
import { OrderingQuantity1 } from "./OrderingQuantity1";

/**
 * Term
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Term1 {
    /** AvailablePeriod */
    AvailablePeriod?: AvailablePeriod1;
    /** Descriptions */
    Descriptions?: Descriptions2;
    /** GroupSize */
    GroupSize?: GroupSize1;
    /** OrderingQuantity */
    OrderingQuantity?: OrderingQuantity1;
}
