import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Status8 } from "./Status8";
import { Values2 } from "./Values2";
import { Remarks4 } from "./Remarks4";

/**
 * RuleMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface RuleMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** xs:string */
    RuleID?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Status */
    Status?: Status8;
    /** Values */
    Values?: Values2;
    /** Remarks */
    Remarks?: Remarks4;
}
