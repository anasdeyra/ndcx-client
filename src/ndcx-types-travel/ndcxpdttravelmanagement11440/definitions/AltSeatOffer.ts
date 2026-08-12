import { Location7 } from "./Location7";
import { Details6 } from "./Details6";
import { OfferPrice2 } from "./OfferPrice2";
import { Associations4 } from "./Associations4";

/**
 * AltSeatOffer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AltSeatOffer {
    /** Location */
    Location?: Location7;
    /** Details */
    Details?: Details6;
    /** OfferPrice */
    OfferPrice?: OfferPrice2;
    /** Associations */
    Associations?: Associations4;
}
