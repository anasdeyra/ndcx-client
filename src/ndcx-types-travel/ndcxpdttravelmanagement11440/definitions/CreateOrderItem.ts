import { OfferItemType } from "./OfferItemType";
import { TimeLimits1 } from "./TimeLimits1";

/**
 * CreateOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CreateOrderItem {
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    OfferItemID?: string;
    /** OfferItemType */
    OfferItemType?: OfferItemType;
    /** TimeLimits */
    TimeLimits?: TimeLimits1;
}
