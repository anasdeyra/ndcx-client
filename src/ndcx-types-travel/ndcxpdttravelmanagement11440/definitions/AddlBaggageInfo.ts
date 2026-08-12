import { AllowableBag } from "./AllowableBag";
import { BagCharge } from "./BagCharge";
import { CarryOnAllowableBag } from "./CarryOnAllowableBag";
import { CarryOnChargeableBag } from "./CarryOnChargeableBag";
import { CarryOnFree } from "./CarryOnFree";
import { CheckedFree } from "./CheckedFree";
import { CheckedChargeableBag } from "./CheckedChargeableBag";

/**
 * AddlBaggageInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface AddlBaggageInfo {
    /** AllowableBag[] */
    AllowableBag?: Array<AllowableBag>;
    /** BagCharge[] */
    BagCharge?: Array<BagCharge>;
    /** CarryOnAllowableBag[] */
    CarryOnAllowableBag?: Array<CarryOnAllowableBag>;
    /** CarryOnChargeableBag[] */
    CarryOnChargeableBag?: Array<CarryOnChargeableBag>;
    /** CarryOnFree */
    CarryOnFree?: CarryOnFree;
    /** CheckedFree */
    CheckedFree?: CheckedFree;
    /** CheckedChargeableBag[] */
    CheckedChargeableBag?: Array<CheckedChargeableBag>;
}
