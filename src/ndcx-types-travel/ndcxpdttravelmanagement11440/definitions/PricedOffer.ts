import { CreateOrderItem } from "./CreateOrderItem";
import { SelectedOffer } from "./SelectedOffer";

/**
 * PricedOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PricedOffer {
    /** CreateOrderItem[] */
    CreateOrderItem?: Array<CreateOrderItem>;
    /** SelectedOffer[] */
    SelectedOffer?: Array<SelectedOffer>;
}
