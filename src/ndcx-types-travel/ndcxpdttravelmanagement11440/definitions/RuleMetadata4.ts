import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Status12 } from "./Status12";
import { Values4 } from "./Values4";
import { Remarks6 } from "./Remarks6";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface RuleMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** xs:string */
    RuleID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status12;
    /** Values */
    Values?: Values4;
    /** Remarks */
    Remarks?: Remarks6;
}
