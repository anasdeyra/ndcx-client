import { ScrollingInformation1 } from "./ScrollingInformation1";
import { ErrorGroup } from "./ErrorGroup";
import { FareList } from "./FareList";

/** Ticket_DisplayTSTReply */
export interface TicketDisplayTstReply {
    /** scrollingInformation */
    scrollingInformation?: ScrollingInformation1;
    /** errorGroup */
    errorGroup?: ErrorGroup;
    /** fareList[] */
    fareList?: Array<FareList>;
}
