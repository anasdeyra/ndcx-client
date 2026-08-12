import { SegmentReferences } from "./SegmentReferences";
import { PassengerReferences } from "./PassengerReferences";

/** Associations */
export interface Associations1 {
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences>;
    /** PassengerReferences[] */
    PassengerReferences?: Array<PassengerReferences>;
}
