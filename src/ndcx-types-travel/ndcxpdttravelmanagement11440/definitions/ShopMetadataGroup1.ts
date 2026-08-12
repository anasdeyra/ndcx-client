import { Baggage1 } from "./Baggage1";
import { Fare3 } from "./Fare3";
import { Flight7 } from "./Flight7";
import { Location8 } from "./Location8";
import { Offer5 } from "./Offer5";
import { Pricing1 } from "./Pricing1";
import { Qualifier1 } from "./Qualifier1";
import { Seat3 } from "./Seat3";

/**
 * ShopMetadataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ShopMetadataGroup1 {
    /** Baggage */
    Baggage?: Baggage1;
    /** Fare */
    Fare?: Fare3;
    /** Flight */
    Flight?: Flight7;
    /** Location */
    Location?: Location8;
    /** Offer */
    Offer?: Offer5;
    /** Pricing */
    Pricing?: Pricing1;
    /** Qualifier */
    Qualifier?: Qualifier1;
    /** Seat */
    Seat?: Seat3;
}
