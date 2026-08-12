import { AcceptRepricedOrder } from "./AcceptRepricedOrder";
import { UpdatePax } from "./UpdatePax";
import { UpdateOrderItem } from "./UpdateOrderItem";
import { AcceptChange } from "./AcceptChange";
import { SplitOrder } from "./SplitOrder";

/**
 * ChangeOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface ChangeOrder {
    /** AcceptRepricedOrder */
    AcceptRepricedOrder?: AcceptRepricedOrder;
    /** UpdatePax[] */
    UpdatePax?: Array<UpdatePax>;
    /** UpdateOrderItem */
    UpdateOrderItem?: UpdateOrderItem;
    /** AcceptChange */
    AcceptChange?: AcceptChange;
    /** SplitOrder */
    SplitOrder?: SplitOrder;
}
