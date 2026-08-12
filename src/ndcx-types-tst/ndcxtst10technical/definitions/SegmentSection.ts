import { ElementManagementStructData } from "./ElementManagementStructData";
import { ReferenceForRecordLocator } from "./ReferenceForRecordLocator";
import { DcsSegmentInfo } from "./DcsSegmentInfo";

/** segmentSection */
export interface SegmentSection {
    /** elementManagementStructData */
    elementManagementStructData?: ElementManagementStructData;
    /** referenceForStructDataElement */
    referenceForStructDataElement?: ReferenceForRecordLocator;
    /** dcsSegmentInfo */
    dcsSegmentInfo?: DcsSegmentInfo;
}
