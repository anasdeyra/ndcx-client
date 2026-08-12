import { AwardPricing } from "./AwardPricing";
import { CombinationPricing } from "./CombinationPricing";
import { DetailCurrencyPrice } from "./DetailCurrencyPrice";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Price2 {
    /** AwardPricing */
    AwardPricing?: AwardPricing;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing;
    /** xsd:decimal */
    SimpleCurrencyPrice?: number;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice;
    /** xsd:decimal */
    EncodedCurrencyPrice?: number;
}
