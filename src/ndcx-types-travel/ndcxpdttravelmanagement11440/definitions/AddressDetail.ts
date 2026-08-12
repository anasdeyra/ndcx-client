import { Address2 } from "./Address2";
import { Directions } from "./Directions";

/**
 * AddressDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AddressDetail {
    /** Address */
    Address?: Address2;
    /** Directions */
    Directions?: Directions;
}
