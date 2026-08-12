import { OfferExpiration } from "./OfferExpiration";
import { Payment1 } from "./Payment1";
import { OtherLimits } from "./OtherLimits";

/**
 * TimeLimits
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface TimeLimits2 {
    /** OfferExpiration */
    OfferExpiration?: OfferExpiration;
    /** Payment */
    Payment?: Payment1;
    /** OtherLimits */
    OtherLimits?: OtherLimits;
}
