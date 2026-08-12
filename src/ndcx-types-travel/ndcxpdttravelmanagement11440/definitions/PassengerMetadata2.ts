import { AugmentationPoint4 } from "./AugmentationPoint4";
import { NameDetail2 } from "./NameDetail2";

/**
 * PassengerMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PassengerMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** NameDetail */
    NameDetail?: NameDetail2;
}
