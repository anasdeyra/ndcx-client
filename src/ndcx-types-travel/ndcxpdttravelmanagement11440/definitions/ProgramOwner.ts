import { MarketingCarrier } from "./MarketingCarrier";
import { Org } from "./Org";

/**
 * ProgramOwner
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ProgramOwner {
    /** Carrier */
    Carrier?: MarketingCarrier;
    /** Org */
    Org?: Org;
}
