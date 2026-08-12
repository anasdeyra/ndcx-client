import { Baggage2 } from "./Baggage2";
import { Fare5 } from "./Fare5";
import { Flight9 } from "./Flight9";
import { Location14 } from "./Location14";
import { Offer6 } from "./Offer6";
import { Pricing2 } from "./Pricing2";
import { Qualifier2 } from "./Qualifier2";
import { Seat4 } from "./Seat4";

/**
 * ShopMetadataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ShopMetadataGroup2 {
    /** Baggage */
    Baggage?: Baggage2;
    /** Fare */
    Fare?: Fare5;
    /** Flight */
    Flight?: Flight9;
    /** Location */
    Location?: Location14;
    /** Offer */
    Offer?: Offer6;
    /** Pricing */
    Pricing?: Pricing2;
    /** Qualifier */
    Qualifier?: Qualifier2;
    /** Seat */
    Seat?: Seat4;
}
