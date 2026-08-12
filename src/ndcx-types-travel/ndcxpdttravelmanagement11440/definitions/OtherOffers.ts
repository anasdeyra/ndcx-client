import { ALaCarteOffer } from "./ALaCarteOffer";
import { Offer1 } from "./Offer1";

/**
 * OtherOffers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface OtherOffers {
    /** ALaCarteOffer */
    ALaCarteOffer?: ALaCarteOffer;
    /** Offer[] */
    Offer?: Array<Offer1>;
}
