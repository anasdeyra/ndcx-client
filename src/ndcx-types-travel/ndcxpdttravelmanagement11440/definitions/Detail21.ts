import { ServiceCombinations3 } from "./ServiceCombinations3";
import { ServiceCoupon3 } from "./ServiceCoupon3";
import { ServiceFulfillment3 } from "./ServiceFulfillment3";
import { ServiceItemQuantityRules3 } from "./ServiceItemQuantityRules3";

/**
 * Detail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Detail21 {
    /** ServiceCombinations */
    ServiceCombinations?: ServiceCombinations3;
    /** ServiceCoupon */
    ServiceCoupon?: ServiceCoupon3;
    /** ServiceFulfillment */
    ServiceFulfillment?: ServiceFulfillment3;
    /** ServiceItemQuantityRules */
    ServiceItemQuantityRules?: ServiceItemQuantityRules3;
}
