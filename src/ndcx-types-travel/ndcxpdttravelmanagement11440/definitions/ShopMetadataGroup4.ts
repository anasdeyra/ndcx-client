import { Baggage4 } from "./Baggage4";
import { Fare8 } from "./Fare8";
import { Flight13 } from "./Flight13";
import { Location23 } from "./Location23";
import { Offer9 } from "./Offer9";
import { Pricing4 } from "./Pricing4";
import { Qualifier4 } from "./Qualifier4";
import { Seat7 } from "./Seat7";

/**
 * ShopMetadataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ShopMetadataGroup4 {
    /** Baggage */
    Baggage?: Baggage4;
    /** Fare */
    Fare?: Fare8;
    /** Flight */
    Flight?: Flight13;
    /** Location */
    Location?: Location23;
    /** Offer */
    Offer?: Offer9;
    /** Pricing */
    Pricing?: Pricing4;
    /** Qualifier */
    Qualifier?: Qualifier4;
    /** Seat */
    Seat?: Seat7;
}
