import { PayloadAttributes } from "./PayloadAttributes";
import { PointOfSale } from "./PointOfSale";
import { Party } from "./Party";
import { Request } from "./Request";

/** AMA_TravelOfferPriceRQ */
export interface AmaTravelOfferPriceRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes;
    /** PointOfSale */
    PointOfSale?: PointOfSale;
    /** Party */
    Party?: Party;
    /** Request */
    Request?: Request;
}
