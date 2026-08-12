import { OfferPrice1 } from "./OfferPrice1";
import { FareDetail1 } from "./FareDetail1";
import { Associations4 } from "./Associations4";

/**
 * AltPricedFlightOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AltPricedFlightOffer {
    /** OfferPrice */
    OfferPrice?: OfferPrice1;
    /** FareDetail */
    FareDetail?: FareDetail1;
    /** Associations */
    Associations?: Associations4;
}
