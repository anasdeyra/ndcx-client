import { RepriceOrder } from "./RepriceOrder";
import { ReshopOrder } from "./ReshopOrder";
import { ReuseTickets } from "./ReuseTickets";

/**
 * UpdateOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface UpdateOrder {
    /** RepriceOrder */
    RepriceOrder?: RepriceOrder;
    /** ReshopOrder */
    ReshopOrder?: ReshopOrder;
    /** ReuseTickets */
    ReuseTickets?: ReuseTickets;
}
