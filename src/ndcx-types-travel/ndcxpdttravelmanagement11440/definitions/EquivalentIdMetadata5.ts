import { AugmentationPoint7 } from "./AugmentationPoint7";
import { EquivId5 } from "./EquivId5";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface EquivalentIdMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** EquivID[] */
    EquivID?: Array<EquivId5>;
}
