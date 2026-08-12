import { OfferPrice } from "./OfferPrice";
import { Associations4 } from "./Associations4";

/**
 * AltOtherOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AltOtherOffer {
    /** OfferPrice */
    OfferPrice?: OfferPrice;
    /** Associations */
    Associations?: Associations4;
}
