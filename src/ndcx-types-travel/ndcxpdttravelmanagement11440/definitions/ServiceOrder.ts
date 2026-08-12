import { AddOfferItems } from "./AddOfferItems";
import { DeleteOrderItem1 } from "./DeleteOrderItem1";

/**
 * ServiceOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ServiceOrder {
    /** AddOfferItems */
    AddOfferItems?: AddOfferItems;
    /** DeleteOrderItem[] */
    DeleteOrderItem?: Array<DeleteOrderItem1>;
}
