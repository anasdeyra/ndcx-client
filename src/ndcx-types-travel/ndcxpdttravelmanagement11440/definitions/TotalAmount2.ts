import { AwardPricing1 } from "./AwardPricing1";
import { CombinationPricing2 } from "./CombinationPricing2";
import { DetailCurrencyPrice1 } from "./DetailCurrencyPrice1";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TotalAmount2 {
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
