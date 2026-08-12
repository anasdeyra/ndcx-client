import { ConnexInformation } from "./ConnexInformation";
import { SegDetails } from "./SegDetails";
import { FareQualifier1 } from "./FareQualifier1";
import { ValidityInformation } from "./ValidityInformation";
import { BagAllowanceInformation } from "./BagAllowanceInformation";
import { PaxSegReference } from "./PaxSegReference";
import { SequenceInformation } from "./SequenceInformation";

/** segmentInformation */
export interface SegmentInformation {
    /** connexInformation */
    connexInformation?: ConnexInformation;
    /** segDetails */
    segDetails?: SegDetails;
    /** fareQualifier[] */
    fareQualifier?: Array<FareQualifier1>;
    /** validityInformation[] */
    validityInformation?: Array<ValidityInformation>;
    /** bagAllowanceInformation */
    bagAllowanceInformation?: BagAllowanceInformation;
    /** segmentReference */
    segmentReference?: PaxSegReference;
    /** sequenceInformation */
    sequenceInformation?: SequenceInformation;
}
