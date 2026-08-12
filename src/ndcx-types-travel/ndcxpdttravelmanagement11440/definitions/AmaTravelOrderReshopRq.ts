import { PayloadAttributes8 } from "./PayloadAttributes8";
import { PointOfSale5 } from "./PointOfSale5";
import { Party6 } from "./Party6";
import { Request5 } from "./Request5";

/** AMA_TravelOrderReshopRQ */
export interface AmaTravelOrderReshopRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes8;
    /** PointOfSale */
    PointOfSale?: PointOfSale5;
    /** Party */
    Party?: Party6;
    /** Request */
    Request?: Request5;
}
