import { PricingMessage } from "./PricingMessage";
import { MonetaryInformation } from "./MonetaryInformation";

/** fare */
export interface Fare {
    /** pricingMessage */
    pricingMessage?: PricingMessage;
    /** monetaryInformation */
    monetaryInformation?: MonetaryInformation;
}
