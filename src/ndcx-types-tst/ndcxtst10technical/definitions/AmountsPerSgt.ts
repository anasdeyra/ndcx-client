import { SgtRef } from "./SgtRef";
import { ItineraryAmounts } from "./ItineraryAmounts";

/** amountsPerSgt */
export interface AmountsPerSgt {
    /** sgtRef */
    sgtRef?: SgtRef;
    /** amounts */
    amounts?: ItineraryAmounts;
}
