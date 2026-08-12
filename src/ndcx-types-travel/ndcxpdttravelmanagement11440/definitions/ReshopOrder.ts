import { UpdatePax1 } from "./UpdatePax1";
import { UpdatePaxName } from "./UpdatePaxName";
import { ServiceOrder } from "./ServiceOrder";

/**
 * ReshopOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ReshopOrder {
    /** UpdatePax[] */
    UpdatePax?: Array<UpdatePax1>;
    /** UpdatePaxName */
    UpdatePaxName?: UpdatePaxName;
    /** ServiceOrder */
    ServiceOrder?: ServiceOrder;
}
