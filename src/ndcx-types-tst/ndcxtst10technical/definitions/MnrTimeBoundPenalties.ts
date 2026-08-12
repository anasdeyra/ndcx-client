import { PenaltyDetails } from "./PenaltyDetails";
import { DummyNet9 } from "./DummyNet9";

/**
 * mnrTimeBoundPenalties
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MnrTimeBoundPenalties {
    /** penaltyDetails[] */
    penaltyDetails?: Array<PenaltyDetails>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet9;
}
