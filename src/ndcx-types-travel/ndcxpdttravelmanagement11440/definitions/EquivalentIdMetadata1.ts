import { AugmentationPoint3 } from "./AugmentationPoint3";
import { EquivId1 } from "./EquivId1";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface EquivalentIdMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** EquivID[] */
    EquivID?: Array<EquivId1>;
}
