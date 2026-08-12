import { AugmentationPoint } from "./AugmentationPoint";
import { EquivId } from "./EquivId";

/**
 * EquivalentID_Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface EquivalentIdMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** EquivID[] */
    EquivID?: Array<EquivId>;
}
