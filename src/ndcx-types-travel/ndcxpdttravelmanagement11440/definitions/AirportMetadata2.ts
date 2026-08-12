import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Contacts3 } from "./Contacts3";
import { Directions7 } from "./Directions7";
import { Position6 } from "./Position6";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface AirportMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** Contacts */
    Contacts?: Contacts3;
    /** Directions */
    Directions?: Directions7;
    /** Position */
    Position?: Position6;
}
