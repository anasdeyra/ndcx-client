import { AwardPricing3 } from "./AwardPricing3";
import { CombinationPricing4 } from "./CombinationPricing4";
import { DetailCurrencyPrice3 } from "./DetailCurrencyPrice3";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface TotalAmount4 {
    /** AwardPricing */
    AwardPricing?: AwardPricing3;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing4;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice3;
    /** xs:decimal */
    EncodedCurrencyPrice?: number;
    /** xs:decimal */
    SimpleCurrencyPrice?: number;
}
