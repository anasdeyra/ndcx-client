import { ServiceCombinations1 } from "./ServiceCombinations1";
import { ServiceCoupon1 } from "./ServiceCoupon1";
import { ServiceFulfillment1 } from "./ServiceFulfillment1";
import { ServiceItemQuantityRules1 } from "./ServiceItemQuantityRules1";

/**
 * Detail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Detail7 {
    /** ServiceCombinations */
    ServiceCombinations?: ServiceCombinations1;
    /** ServiceCoupon */
    ServiceCoupon?: ServiceCoupon1;
    /** ServiceFulfillment */
    ServiceFulfillment?: ServiceFulfillment1;
    /** ServiceItemQuantityRules */
    ServiceItemQuantityRules?: ServiceItemQuantityRules1;
}
