import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Directions5 } from "./Directions5";
import { Position3 } from "./Position3";

/**
 * CityMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CityMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** Directions */
    Directions?: Directions5;
    /** Position */
    Position?: Position3;
}
