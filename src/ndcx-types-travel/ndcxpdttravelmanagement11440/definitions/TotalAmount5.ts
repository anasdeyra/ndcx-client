import { AwardPricing4 } from "./AwardPricing4";
import { CombinationPricing5 } from "./CombinationPricing5";
import { DetailCurrencyPrice4 } from "./DetailCurrencyPrice4";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface TotalAmount5 {
    /** AwardPricing */
    AwardPricing?: AwardPricing4;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing5;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice4;
    /** xs:decimal */
    EncodedCurrencyPrice?: number;
    /** xs:decimal */
    SimpleCurrencyPrice?: number;
}
