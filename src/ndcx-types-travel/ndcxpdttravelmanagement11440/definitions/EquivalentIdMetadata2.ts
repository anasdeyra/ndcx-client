import { AugmentationPoint4 } from "./AugmentationPoint4";
import { EquivId2 } from "./EquivId2";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface EquivalentIdMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** EquivID[] */
    EquivID?: Array<EquivId2>;
}
