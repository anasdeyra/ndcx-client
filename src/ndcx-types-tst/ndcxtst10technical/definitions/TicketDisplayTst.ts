import { DisplayMode } from "./DisplayMode";
import { PnrLocatorData } from "./PnrLocatorData";
import { ScrollingInformation } from "./ScrollingInformation";
import { TstReference } from "./TstReference";
import { PsaInformation } from "./PsaInformation";

/** Ticket_DisplayTST */
export interface TicketDisplayTst {
    /** displayMode */
    displayMode?: DisplayMode;
    /** pnrLocatorData */
    pnrLocatorData?: PnrLocatorData;
    /** scrollingInformation */
    scrollingInformation?: ScrollingInformation;
    /** tstReference[] */
    tstReference?: Array<TstReference>;
    /** psaInformation */
    psaInformation?: PsaInformation;
}
