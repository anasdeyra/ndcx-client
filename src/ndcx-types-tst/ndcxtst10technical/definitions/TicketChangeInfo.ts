import { TicketNumberDetails } from "./TicketNumberDetails";
import { TicketRequestedSegments } from "./TicketRequestedSegments";

/** ticketChangeInfo */
export interface TicketChangeInfo {
    /** ticketNumberDetails */
    ticketNumberDetails?: TicketNumberDetails;
    /** ticketRequestedSegments[] */
    ticketRequestedSegments?: Array<TicketRequestedSegments>;
}
