import { Baggage3 } from "./Baggage3";
import { Fare6 } from "./Fare6";
import { Flight11 } from "./Flight11";
import { Location17 } from "./Location17";
import { Offer8 } from "./Offer8";
import { Pricing3 } from "./Pricing3";
import { Qualifier3 } from "./Qualifier3";
import { Seat6 } from "./Seat6";

/**
 * ShopMetadataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ShopMetadataGroup3 {
    /** Baggage */
    Baggage?: Baggage3;
    /** Fare */
    Fare?: Fare6;
    /** Flight */
    Flight?: Flight11;
    /** Location */
    Location?: Location17;
    /** Offer */
    Offer?: Offer8;
    /** Pricing */
    Pricing?: Pricing3;
    /** Qualifier */
    Qualifier?: Qualifier3;
    /** Seat */
    Seat?: Seat6;
}
