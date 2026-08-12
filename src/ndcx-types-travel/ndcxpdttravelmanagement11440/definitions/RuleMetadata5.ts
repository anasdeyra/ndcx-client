import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Status14 } from "./Status14";
import { Values5 } from "./Values5";
import { Remarks7 } from "./Remarks7";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface RuleMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** xs:string */
    RuleID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status14;
    /** Values */
    Values?: Values5;
    /** Remarks */
    Remarks?: Remarks7;
}
