import { AugmentationPoint5 } from "./AugmentationPoint5";
import { EquivId3 } from "./EquivId3";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface EquivalentIdMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** EquivID[] */
    EquivID?: Array<EquivId3>;
}
