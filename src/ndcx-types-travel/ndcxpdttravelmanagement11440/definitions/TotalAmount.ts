import { AwardPricing } from "./AwardPricing";
import { CombinationPricing } from "./CombinationPricing";
import { DetailCurrencyPrice } from "./DetailCurrencyPrice";

/**
 * TotalAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface TotalAmount {
    /** AwardPricing */
    AwardPricing?: AwardPricing;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing;
    /** DetailCurrencyPrice */
    DetailCurrencyPrice?: DetailCurrencyPrice;
    /** xsd:decimal */
    EncodedCurrencyPrice?: number;
    /** xsd:decimal */
    SimpleCurrencyPrice?: number;
}
