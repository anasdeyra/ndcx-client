import { AwardPricing2 } from "./AwardPricing2";
import { CombinationPricing3 } from "./CombinationPricing3";
import { DetailCurrencyPrice2 } from "./DetailCurrencyPrice2";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface TotalAmount3 {
    /** AwardPricing */
    AwardPricing?: AwardPricing2;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing3;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice2;
    /** xs:decimal */
    EncodedCurrencyPrice?: number;
    /** xs:decimal */
    SimpleCurrencyPrice?: number;
}
