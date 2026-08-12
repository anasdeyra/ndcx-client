import { PayloadAttributes4 } from "./PayloadAttributes4";
import { PointOfSale2 } from "./PointOfSale2";
import { Party2 } from "./Party2";
import { Request2 } from "./Request2";

/** AMA_TravelOrderChangeRQ */
export interface AmaTravelOrderChangeRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes4;
    /** PointOfSale */
    PointOfSale?: PointOfSale2;
    /** Party */
    Party?: Party2;
    /** Request */
    Request?: Request2;
}
