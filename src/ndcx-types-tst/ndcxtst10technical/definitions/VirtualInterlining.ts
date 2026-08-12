import { Itinerary2 } from "./Itinerary2";
import { Recommendation1 } from "./Recommendation1";

/** virtualInterlining */
export interface VirtualInterlining {
    /** itinerary */
    itinerary?: Itinerary2;
    /** recommendation[] */
    recommendation?: Array<Recommendation1>;
}
