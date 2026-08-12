import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Status10 } from "./Status10";
import { Values3 } from "./Values3";
import { Remarks5 } from "./Remarks5";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface RuleMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** xs:string */
    RuleID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status10;
    /** Values */
    Values?: Values3;
    /** Remarks */
    Remarks?: Remarks5;
}
