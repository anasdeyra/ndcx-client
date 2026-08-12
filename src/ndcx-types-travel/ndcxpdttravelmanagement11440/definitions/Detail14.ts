import { ServiceCombinations2 } from "./ServiceCombinations2";
import { ServiceCoupon2 } from "./ServiceCoupon2";
import { ServiceFulfillment2 } from "./ServiceFulfillment2";
import { ServiceItemQuantityRules2 } from "./ServiceItemQuantityRules2";

/**
 * Detail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Detail14 {
    /** ServiceCombinations */
    ServiceCombinations?: ServiceCombinations2;
    /** ServiceCoupon */
    ServiceCoupon?: ServiceCoupon2;
    /** ServiceFulfillment */
    ServiceFulfillment?: ServiceFulfillment2;
    /** ServiceItemQuantityRules */
    ServiceItemQuantityRules?: ServiceItemQuantityRules2;
}
