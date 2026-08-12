import { CarrierFeeType } from "./CarrierFeeType";
import { CarrierFeeInfo } from "./CarrierFeeInfo";

/** carrierFeesGroup */
export interface CarrierFeesGroup {
    /** carrierFeeType */
    carrierFeeType?: CarrierFeeType;
    /** carrierFeeInfo[] */
    carrierFeeInfo?: Array<CarrierFeeInfo>;
}
