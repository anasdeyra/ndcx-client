import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Contacts6 } from "./Contacts6";
import { Directions16 } from "./Directions16";
import { Position12 } from "./Position12";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface AirportMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** Contacts */
    Contacts?: Contacts6;
    /** Directions */
    Directions?: Directions16;
    /** Position */
    Position?: Position12;
}
