import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Status4 } from "./Status4";
import { Values1 } from "./Values1";
import { Remarks3 } from "./Remarks3";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface RuleMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** xs:string */
    RuleID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status4;
    /** Values */
    Values?: Values1;
    /** Remarks */
    Remarks?: Remarks3;
}
