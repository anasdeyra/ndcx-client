import { PayloadAttributes7 } from "./PayloadAttributes7";
import { PointOfSale4 } from "./PointOfSale4";
import { Party5 } from "./Party5";
import { Request4 } from "./Request4";

/** AMA_TravelOrderPayRQ */
export interface AmaTravelOrderPayRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes7;
    /** PointOfSale */
    PointOfSale?: PointOfSale4;
    /** Party */
    Party?: Party5;
    /** Request */
    Request?: Request4;
}
