import { AugmentationPoint } from "./AugmentationPoint";
import { Position1 } from "./Position1";

/**
 * StateProvMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface StateProvMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Position */
    Position?: Position1;
}
