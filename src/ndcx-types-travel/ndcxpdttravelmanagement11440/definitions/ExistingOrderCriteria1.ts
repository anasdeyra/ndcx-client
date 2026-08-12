import { OfferItem2 } from "./OfferItem2";
import { Order5 } from "./Order5";

/**
 * ExistingOrderCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ExistingOrderCriteria1 {
    /** OfferItem */
    OfferItem?: OfferItem2;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** Order */
    Order?: Order5;
}
