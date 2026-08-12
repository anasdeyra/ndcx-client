import { PayloadAttributes2 } from "./PayloadAttributes2";
import { PointOfSale1 } from "./PointOfSale1";
import { Party1 } from "./Party1";
import { Request1 } from "./Request1";

/** AMA_TravelOrderCancelRQ */
export interface AmaTravelOrderCancelRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes2;
    /** PointOfSale */
    PointOfSale?: PointOfSale1;
    /** Party */
    Party?: Party1;
    /** Request */
    Request?: Request1;
}
