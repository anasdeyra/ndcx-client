import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Contacts4 } from "./Contacts4";
import { Directions10 } from "./Directions10";
import { Position8 } from "./Position8";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface AirportMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** Contacts */
    Contacts?: Contacts4;
    /** Directions */
    Directions?: Directions10;
    /** Position */
    Position?: Position8;
}
