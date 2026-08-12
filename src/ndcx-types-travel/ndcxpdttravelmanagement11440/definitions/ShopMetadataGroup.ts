import { Baggage } from "./Baggage";
import { Fare1 } from "./Fare1";
import { Flight } from "./Flight";
import { Location2 } from "./Location2";
import { Offer } from "./Offer";
import { Pricing } from "./Pricing";
import { Qualifier } from "./Qualifier";
import { Seat } from "./Seat";

/**
 * ShopMetadataGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ShopMetadataGroup {
    /** Baggage */
    Baggage?: Baggage;
    /** Fare */
    Fare?: Fare1;
    /** Flight */
    Flight?: Flight;
    /** Location */
    Location?: Location2;
    /** Offer */
    Offer?: Offer;
    /** Pricing */
    Pricing?: Pricing;
    /** Qualifier */
    Qualifier?: Qualifier;
    /** Seat */
    Seat?: Seat;
}
