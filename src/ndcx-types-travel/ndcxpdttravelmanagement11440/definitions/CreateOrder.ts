import { SelectedOffer2 } from "./SelectedOffer2";
import { CreateTravelOrderItem1 } from "./CreateTravelOrderItem1";

/**
 * CreateOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface CreateOrder {
    /** SelectedOffer[] */
    SelectedOffer?: Array<SelectedOffer2>;
    /** OrderOfferItemType */
    CreateOrderItem?: Array<string>;
    /** CreateTravelOrderItem[] */
    CreateTravelOrderItem?: Array<CreateTravelOrderItem1>;
}
