import { AugmentationPoint } from "./AugmentationPoint";
import { Directions1 } from "./Directions1";
import { Position1 } from "./Position1";

/**
 * CityMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CityMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Directions */
    Directions?: Directions1;
    /** Position */
    Position?: Position1;
}
