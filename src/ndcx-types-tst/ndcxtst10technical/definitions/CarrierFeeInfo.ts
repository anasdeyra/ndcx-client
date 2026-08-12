import { CarrierFeeSubcode } from "./CarrierFeeSubcode";
import { CommercialName1 } from "./CommercialName1";
import { FeeAmount } from "./FeeAmount";
import { FeeTax1 } from "./FeeTax1";

/** carrierFeeInfo */
export interface CarrierFeeInfo {
    /** carrierFeeSubcode */
    carrierFeeSubcode?: CarrierFeeSubcode;
    /** commercialName */
    commercialName?: CommercialName1;
    /** feeAmount */
    feeAmount?: FeeAmount;
    /** feeTax[] */
    feeTax?: Array<FeeTax1>;
}
