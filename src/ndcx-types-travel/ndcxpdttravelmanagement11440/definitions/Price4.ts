import { AwardPricing1 } from "./AwardPricing1";
import { CombinationPricing2 } from "./CombinationPricing2";
import { DetailCurrencyPrice1 } from "./DetailCurrencyPrice1";

/** Price */
export interface Price4 {
    /** AwardPricing */
    AwardPricing?: AwardPricing1;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing2;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice1;
    /** xs:decimal */
    EncodedCurrencyPrice?: number;
    /** xs:decimal */
    SimpleCurrencyPrice?: number;
}
