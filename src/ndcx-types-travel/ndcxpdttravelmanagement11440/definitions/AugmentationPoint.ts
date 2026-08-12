import { AugPoint } from "./AugPoint";
import { Lists } from "./Lists";

/**
 * AugmentationPoint
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AugmentationPoint {
    /** AugPoint[] */
    AugPoint?: Array<AugPoint>;
    /** Lists */
    Lists?: Lists;
}
