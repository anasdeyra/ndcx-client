import { PayloadAttributes13 } from "./PayloadAttributes13";
import { PointOfSale8 } from "./PointOfSale8";
import { Party9 } from "./Party9";
import { Request8 } from "./Request8";

/** AMA_TravelServiceListRQ */
export interface AmaTravelServiceListRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes13;
    /** PointOfSale */
    PointOfSale?: PointOfSale8;
    /** Party */
    Party?: Party9;
    /** Request */
    Request?: Request8;
}
