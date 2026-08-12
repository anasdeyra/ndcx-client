import { AwardPricing5 } from "./AwardPricing5";
import { CombinationPricing6 } from "./CombinationPricing6";
import { DetailCurrencyPrice5 } from "./DetailCurrencyPrice5";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface TotalAmount6 {
    /** AwardPricing */
    AwardPricing?: AwardPricing5;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing6;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice5;
    /** xs:decimal */
    EncodedCurrencyPrice?: number;
    /** xs:decimal */
    SimpleCurrencyPrice?: number;
}
