import { CarrierFeeDetails } from "./CarrierFeeDetails";
import { OtherSelectionDetails } from "./OtherSelectionDetails";

/**
 * feeTypeInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FeeTypeInfo {
    /** carrierFeeDetails */
    carrierFeeDetails?: CarrierFeeDetails;
    /** otherSelectionDetails[] */
    otherSelectionDetails?: Array<OtherSelectionDetails>;
}
