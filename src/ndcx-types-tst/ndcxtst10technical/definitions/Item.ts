import { PaxName } from "./PaxName";
import { RecLoc } from "./RecLoc";
import { Segment } from "./Segment";
import { Agent } from "./Agent";
import { Pnrdates } from "./Pnrdates";

/** item */
export interface Item {
    /** paxName */
    paxName?: PaxName;
    /** recLoc */
    recLoc?: RecLoc;
    /** segment */
    segment?: Segment;
    /** agent */
    agent?: Agent;
    /** pnrdates[] */
    pnrdates?: Array<Pnrdates>;
}
