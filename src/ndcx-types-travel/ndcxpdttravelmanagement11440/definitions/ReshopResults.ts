import { RepricedOffer } from "./RepricedOffer";
import { ReshopOffers } from "./ReshopOffers";

/**
 * ReshopResults
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ReshopResults {
    /** IndType|xs:boolean */
    NoPriceChangeInd?: boolean;
    /** RepricedOffer */
    RepricedOffer?: RepricedOffer;
    /** ReshopOffers */
    ReshopOffers?: ReshopOffers;
}
