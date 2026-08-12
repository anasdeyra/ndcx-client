import { OfferAssociations } from "./OfferAssociations";
import { OrderAssociations } from "./OrderAssociations";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Associations2 {
    /** OfferAssociations */
    OfferAssociations?: OfferAssociations;
    /** OrderAssociations */
    OrderAssociations?: OrderAssociations;
}
