import { PayloadAttributes6 } from "./PayloadAttributes6";
import { PointOfSale3 } from "./PointOfSale3";
import { Party4 } from "./Party4";
import { Request3 } from "./Request3";

/** AMA_TravelOrderCreateRQ */
export interface AmaTravelOrderCreateRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes6;
    /** PointOfSale */
    PointOfSale?: PointOfSale3;
    /** Party */
    Party?: Party4;
    /** Request */
    Request?: Request3;
}
