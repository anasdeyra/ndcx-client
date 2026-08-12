import { AcceptOffer } from "./AcceptOffer";
import { DeleteOrderItem } from "./DeleteOrderItem";
import { CreateTravelOrderItem } from "./CreateTravelOrderItem";

/**
 * UpdateOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface UpdateOrderItem {
    /** AcceptOffer */
    AcceptOffer?: AcceptOffer;
    /** DeleteOrderItem */
    DeleteOrderItem?: DeleteOrderItem;
    /** CreateTravelOrderItem[] */
    CreateTravelOrderItem?: Array<CreateTravelOrderItem>;
}
