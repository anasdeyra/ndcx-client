import { ALaCarteOffer1 } from "./ALaCarteOffer1";
import { ReshopOffer } from "./ReshopOffer";

/**
 * ReshopOffers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ReshopOffers {
    /** ALaCarteOffer */
    ALaCarteOffer?: ALaCarteOffer1;
    /** ReshopOffer[] */
    ReshopOffer?: Array<ReshopOffer>;
}
