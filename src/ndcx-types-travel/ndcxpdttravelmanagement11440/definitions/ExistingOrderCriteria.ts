import { OfferItem } from "./OfferItem";
import { Order } from "./Order";

/**
 * ExistingOrderCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ExistingOrderCriteria {
    /** OfferItem */
    OfferItem?: OfferItem;
    /** ID_Type|xsd:token */
    PaxRefID?: Array<string>;
    /** Order */
    Order?: Order;
}
