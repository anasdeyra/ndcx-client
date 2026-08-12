import { PayloadAttributes11 } from "./PayloadAttributes11";
import { PointOfSale7 } from "./PointOfSale7";
import { Party8 } from "./Party8";
import { Request7 } from "./Request7";

/** AMA_TravelSeatAvailabilityRQ */
export interface AmaTravelSeatAvailabilityRq {
    /** PayloadAttributes */
    PayloadAttributes?: PayloadAttributes11;
    /** PointOfSale */
    PointOfSale?: PointOfSale7;
    /** Party */
    Party?: Party8;
    /** Request */
    Request?: Request7;
}
