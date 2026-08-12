import { MarkerLegInfo } from "./MarkerLegInfo";
import { LegTravelProduct } from "./LegTravelProduct";
import { InteractiveFreeText } from "./InteractiveFreeText";

/** legInfo */
export interface LegInfo {
    /** markerLegInfo */
    markerLegInfo?: MarkerLegInfo;
    /** legTravelProduct */
    legTravelProduct?: LegTravelProduct;
    /** interactiveFreeText[] */
    interactiveFreeText?: Array<InteractiveFreeText>;
}
