import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Contacts2 } from "./Contacts2";
import { Directions4 } from "./Directions4";
import { Position3 } from "./Position3";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AirportMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** Contacts */
    Contacts?: Contacts2;
    /** Directions */
    Directions?: Directions4;
    /** Position */
    Position?: Position3;
}
