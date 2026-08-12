import { RequestedSegmentAction } from "./RequestedSegmentAction";
import { ConnectPointDetails } from "./ConnectPointDetails";

/** ticketRequestedSegments */
export interface TicketRequestedSegments {
    /** actionIdentification */
    actionIdentification?: RequestedSegmentAction;
    /** connectPointDetails */
    connectPointDetails?: ConnectPointDetails;
}
