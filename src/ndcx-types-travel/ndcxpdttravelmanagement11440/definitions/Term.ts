import { AvailablePeriod } from "./AvailablePeriod";
import { Descriptions } from "./Descriptions";
import { GroupSize } from "./GroupSize";
import { OrderingQuantity } from "./OrderingQuantity";

/**
 * Term
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Term {
    /** AvailablePeriod */
    AvailablePeriod?: AvailablePeriod;
    /** Descriptions */
    Descriptions?: Descriptions;
    /** GroupSize */
    GroupSize?: GroupSize;
    /** OrderingQuantity */
    OrderingQuantity?: OrderingQuantity;
}
