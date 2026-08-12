import { MarkerPax } from "./MarkerPax";
import { SegmentSection } from "./SegmentSection";
import { LegSection } from "./LegSection";

/** dcsData */
export interface DcsData {
    /** markerPax */
    markerPax?: MarkerPax;
    /** markerSegment */
    markerSegment?: MarkerPax;
    /** segmentSection[] */
    segmentSection?: Array<SegmentSection>;
    /** markerLeg */
    markerLeg?: MarkerPax;
    /** legSection[] */
    legSection?: Array<LegSection>;
}
