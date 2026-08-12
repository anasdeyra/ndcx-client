import { AugmentationPoint6 } from "./AugmentationPoint6";
import { EquivId4 } from "./EquivId4";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface EquivalentIdMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** EquivID[] */
    EquivID?: Array<EquivId4>;
}
