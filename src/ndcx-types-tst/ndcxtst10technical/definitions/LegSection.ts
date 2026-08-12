import { ElementManagementStructData } from "./ElementManagementStructData";
import { ReferenceForRecordLocator } from "./ReferenceForRecordLocator";
import { DcsLegInfo } from "./DcsLegInfo";

/** legSection */
export interface LegSection {
    /** elementManagementStructData */
    elementManagementStructData?: ElementManagementStructData;
    /** referenceForStructDataElement */
    referenceForStructDataElement?: ReferenceForRecordLocator;
    /** dcsLegInfo */
    dcsLegInfo?: DcsLegInfo;
}
