import { CombinationPricing1 } from "./CombinationPricing1";
import { AwardPricing } from "./AwardPricing";

/**
 * Total
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Total {
    /** xsd:decimal */
    SimpleCurrencyPrice?: number;
    /** CombinationPricing */
    CombinationPricing?: CombinationPricing1;
    /** AwardPricing */
    AwardPricing?: AwardPricing;
}
