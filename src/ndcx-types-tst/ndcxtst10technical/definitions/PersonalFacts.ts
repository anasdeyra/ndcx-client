import { TravellerInformation2 } from "./TravellerInformation2";
import { ProductInformation1 } from "./ProductInformation1";
import { Ticket2 } from "./Ticket2";

/** personalFacts */
export interface PersonalFacts {
    /** travellerInformation */
    travellerInformation?: TravellerInformation2;
    /** productInformation */
    productInformation?: ProductInformation1;
    /** ticket */
    ticket?: Ticket2;
}
