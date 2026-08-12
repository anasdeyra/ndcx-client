import { PayloadAttributes10 } from "./PayloadAttributes10";
import { PointOfSale6 } from "./PointOfSale6";
import { Party7 } from "./Party7";
import { Request6 } from "./Request6";

/** AMA_TravelOrderRetrieveRQ */
export interface AmaTravelOrderRetrieveRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes10;
    /** PointOfSale */
    PointOfSale?: PointOfSale6;
    /** Party */
    Party?: Party7;
    /** Request */
    Request?: Request6;
}
