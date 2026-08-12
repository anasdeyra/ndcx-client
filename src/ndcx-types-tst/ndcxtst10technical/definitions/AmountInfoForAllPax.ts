import { ItineraryAmounts } from "./ItineraryAmounts";
import { AmountsPerSgt } from "./AmountsPerSgt";

/** amountInfoForAllPax */
export interface AmountInfoForAllPax {
    /** itineraryAmounts */
    itineraryAmounts?: ItineraryAmounts;
    /** amountsPerSgt[] */
    amountsPerSgt?: Array<AmountsPerSgt>;
}
