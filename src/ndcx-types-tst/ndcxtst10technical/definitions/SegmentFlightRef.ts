import { ReferencingDetail2 } from "./ReferencingDetail2";
import { DummyNet5 } from "./DummyNet5";

/**
 * segmentFlightRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface SegmentFlightRef {
    /** referencingDetail[] */
    referencingDetail?: Array<ReferencingDetail2>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet5;
}
