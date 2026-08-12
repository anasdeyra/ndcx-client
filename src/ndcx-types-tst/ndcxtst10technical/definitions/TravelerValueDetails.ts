import { Coverage } from "./Coverage";
import { ExtraPremium } from "./ExtraPremium";

/** travelerValueDetails */
export interface TravelerValueDetails {
    /** travelCost */
    travelCost?: Coverage;
    /** travelAmount */
    travelAmount?: ExtraPremium;
}
