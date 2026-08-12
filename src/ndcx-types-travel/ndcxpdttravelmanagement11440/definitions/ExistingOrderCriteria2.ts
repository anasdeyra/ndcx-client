import { OfferItem3 } from "./OfferItem3";
import { Order8 } from "./Order8";

/**
 * ExistingOrderCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ExistingOrderCriteria2 {
    /** OfferItem */
    OfferItem?: OfferItem3;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** Order */
    Order?: Order8;
}
