import { RequestedSegmentInfo } from "./RequestedSegmentInfo";
import { CnxContextDetails } from "./CnxContextDetails";

/** fareContextDetails */
export interface FareContextDetails {
    /** requestedSegmentInfo */
    requestedSegmentInfo?: RequestedSegmentInfo;
    /** cnxContextDetails[] */
    cnxContextDetails?: Array<CnxContextDetails>;
}
