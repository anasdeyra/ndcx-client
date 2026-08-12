import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Directions8 } from "./Directions8";
import { Position6 } from "./Position6";

/**
 * CityMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CityMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** Directions */
    Directions?: Directions8;
    /** Position */
    Position?: Position6;
}
