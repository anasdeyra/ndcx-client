import { TourOperatorInfo } from "./TourOperatorInfo";
import { TourTotalPrices } from "./TourTotalPrices";

/** remainingAmountsDetails */
export interface RemainingAmountsDetails {
    /** providerCode */
    providerCode?: TourOperatorInfo;
    /** remainingAmount */
    remainingAmount?: TourTotalPrices;
}
