import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Contacts5 } from "./Contacts5";
import { Directions13 } from "./Directions13";
import { Position10 } from "./Position10";

/**
 * AirportMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface AirportMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** Contacts */
    Contacts?: Contacts5;
    /** Directions */
    Directions?: Directions13;
    /** Position */
    Position?: Position10;
}
