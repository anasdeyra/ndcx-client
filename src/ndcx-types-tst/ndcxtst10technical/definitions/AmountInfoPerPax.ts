import { PaxRef } from "./PaxRef";
import { PaxAttributes } from "./PaxAttributes";
import { ItineraryAmounts } from "./ItineraryAmounts";
import { AmountsPerSgt1 } from "./AmountsPerSgt1";

/** amountInfoPerPax */
export interface AmountInfoPerPax {
    /** paxRef */
    paxRef?: PaxRef;
    /** paxAttributes */
    paxAttributes?: PaxAttributes;
    /** itineraryAmounts */
    itineraryAmounts?: ItineraryAmounts;
    /** amountsPerSgt[] */
    amountsPerSgt?: Array<AmountsPerSgt1>;
}
