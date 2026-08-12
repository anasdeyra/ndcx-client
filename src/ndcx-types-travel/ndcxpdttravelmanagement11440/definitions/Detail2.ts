import { ServiceCombinations } from "./ServiceCombinations";
import { ServiceCoupon } from "./ServiceCoupon";
import { ServiceFulfillment } from "./ServiceFulfillment";
import { ServiceItemQuantityRules } from "./ServiceItemQuantityRules";

/**
 * Detail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Detail2 {
    /** ServiceCombinations */
    ServiceCombinations?: ServiceCombinations;
    /** ServiceCoupon */
    ServiceCoupon?: ServiceCoupon;
    /** ServiceFulfillment */
    ServiceFulfillment?: ServiceFulfillment;
    /** ServiceItemQuantityRules */
    ServiceItemQuantityRules?: ServiceItemQuantityRules;
}
