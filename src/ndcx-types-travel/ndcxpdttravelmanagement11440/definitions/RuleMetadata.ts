import { AugmentationPoint } from "./AugmentationPoint";
import { Status1 } from "./Status1";
import { Values } from "./Values";
import { Remarks } from "./Remarks";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface RuleMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** xsd:string */
    RuleID?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status1;
    /** Values */
    Values?: Values;
    /** Remarks */
    Remarks?: Remarks;
}
