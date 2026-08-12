import { AugmentationPoint } from "./AugmentationPoint";
import { Position1 } from "./Position1";

/**
 * ZoneMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ZoneMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Position */
    Position?: Position1;
}
